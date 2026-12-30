import { getCollection, type CollectionEntry } from 'astro:content';
import { getLocalizedPath } from './i18n/config';

export type PickEntry = CollectionEntry<'picks'>;

export function pickPath({ data }: PickEntry) {
  return getLocalizedPath(data.locale, 'picks') + data.slugKey + '/';
}

export async function publishedPicks() {
  const entries = await getCollection('picks', ({ data }) => !data.draft);
  const seen = new Set<string>();
  for (const entry of entries) {
    const path = pickPath(entry);
    if (seen.has(path)) throw new Error(`Duplicate pick: ${path}`);
    seen.add(path);
  }
  return entries.sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt)
    || a.data.slugKey.localeCompare(b.data.slugKey));
}
