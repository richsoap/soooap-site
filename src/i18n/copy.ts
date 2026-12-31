import type { Copy, Locale } from './config';

export function studioOrganization(siteUrl: URL) {
  return {
    '@type': 'Organization',
    name: 'LoafBird Studio',
    alternateName: '摸鱼鸽',
    logo: new URL('/loafbird-logo.png', siteUrl).toString(),
  };
}

const modules = import.meta.glob<Copy>('./content/*.ts', { eager: true, import: 'default' });

export function getCopy(lang: Locale) {
  const copy = modules[`./content/${lang}.ts`];
  if (!copy) throw new Error(`Missing translation for ${lang}`);
  return copy;
}
