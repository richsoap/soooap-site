interface Context {
  request: Request;
  env: { POSTHOG_HOST?: string; POSTHOG_ASSETS_HOST?: string };
}

export async function onRequest({ request, env }: Context) {
  const incoming = new URL(request.url);
  const path = incoming.pathname.replace(/^\/ingest(?=\/|$)/, '') || '/';
  const origin = path.startsWith('/static/')
    ? env.POSTHOG_ASSETS_HOST || 'https://us-assets.i.posthog.com'
    : env.POSTHOG_HOST || 'https://us.i.posthog.com';
  // Assign pathname separately so a leading // cannot replace the destination.
  const target = new URL(origin.includes('://') ? origin : 'https://' + origin);
  if (target.protocol !== 'https:') return new Response(null, { status: 502 });
  target.pathname = path;
  target.search = incoming.search;

  const headers = new Headers(request.headers);
  for (const name of ['host', 'cookie', 'authorization', 'proxy-authorization',
    'forwarded', 'x-forwarded-host', 'x-forwarded-for', 'x-real-ip', 'true-client-ip']) {
    headers.delete(name);
  }
  // Only trust the address supplied by the Cloudflare edge.
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) headers.set('X-Forwarded-For', ip);

  const upstream = await fetch(target, {
    method: request.method,
    body: request.body,
    headers,
    redirect: 'manual',
  });
  const response = new Response(upstream.body, upstream);
  response.headers.delete('set-cookie');
  return response;
}
