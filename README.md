# LoafBird Studio

Astro 5 renders a language selector at `/` and six static pages per locale (25 pages total).
Each of `/zh-cn/`, `/en/`, `/ja/` and `/ko/` has a studio home, `gunmine/`,
`gunmine/faq/`, `devlog/`, `picks/` and `picks/hand-drawn-sketch-indie-games/`. Language links keep you on the same page.

## Run locally

Use Node.js 22. After installing dependencies with `npm install`, run:

```sh
npm run dev
npm run build
npm run preview
```

Stop the dev server before building in the same terminal. The build writes HTML and
the sitemap to `dist/`. Check `dist/index.html`, `dist/en/gunmine/faq/index.html`
and `dist/sitemap-index.xml`. With analytics disabled, the only scripts in the HTML
should be JSON-LD.

Copy `.env.example` to `.env` for local public settings. The Astro config reads
`PUBLIC_SITE_URL` from the process environment, so export it in your shell before
starting Astro, for example:

```sh
export PUBLIC_SITE_URL=https://your-project.pages.dev
npm run build
```

Without an override the site uses https://loafbird.com. The sitemap, canonical links,
JSON-LD URLs and alternates follow the build setting. The files in `public/` always
reference the production domain. Update them if the permanent domain changes.

## Deploy to Cloudflare Pages

1. In Workers & Pages, create a Pages project and connect the Git repository.
2. Select the production branch. Use the repository root, build command
   `npm run build`, output directory `dist` and `NODE_VERSION=22`.
   Keep `functions/` at the repository root so Pages picks up the proxy.
3. Set `PUBLIC_SITE_URL` to your Pages origin if you want preview URLs before
   attaching the domain. Configure preview and production settings separately.
4. Deploy and check the root selector, all four languages and `/sitemap-index.xml`.
5. In the project's **Custom domains**, add `loafbird.com`. For the apex domain,
   use the Cloudflare DNS zone in the same account. Complete DNS activation and
   wait for HTTPS. Remove the production URL override or set it to
   `https://loafbird.com`, then rebuild and check the canonical links.

## Optional PostHog analytics

Leave `PUBLIC_POSTHOG_KEY` blank to skip the loader. To enable it, set the public
project token and rebuild. Never put a personal API key in a public variable.
`PUBLIC_POSTHOG_UI_HOST` defaults to `https://us.posthog.com`.

The Pages Function routes `/ingest/static/*` to `https://us-assets.i.posthog.com/static/*`
and other `/ingest/*` requests to `https://us.i.posthog.com/*`. Override
`POSTHOG_ASSETS_HOST` and `POSTHOG_HOST` in Pages runtime settings for a different
region. Use HTTPS origins and select the matching UI host.

Astro dev and preview serve the site alone. To test the function, build first,
then run `npx wrangler pages dev dist` from the project root. Put local runtime
overrides in `.dev.vars`. With a project token configured, check the browser
network panel for `/ingest/static/array.js` and event requests under `/ingest/`.

## Add a language

1. Add a lowercase path key in `src/i18n/config.ts` with its hreflang, HTML
   language code, full label and short label.
2. Copy `src/i18n/content/en.ts` to `src/i18n/content/<key>.ts` and translate the
   values. Keep the keys and the order of the four colors and episodes.

Rebuild. Astro discovers the module and creates the four routes, selector,
navigation and alternate links from the registry. The hand-written `public/llms.txt`
is a separate editorial directory of the four launch languages.

## References

- [Astro internationalization](https://docs.astro.build/en/guides/internationalization/)
- [Cloudflare Pages for Astro](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [PostHog Cloudflare proxy](https://posthog.com/docs/advanced/proxy/cloudflare)
- [PostHog browser SDK](https://posthog.com/docs/libraries/js)
