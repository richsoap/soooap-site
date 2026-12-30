export const registry = {
  'zh-cn': { hreflang: 'zh-CN', htmlLang: 'zh-CN', label: '简体中文', short: '中文' },
  en: { hreflang: 'en', htmlLang: 'en', label: 'English', short: 'EN' },
  ja: { hreflang: 'ja', htmlLang: 'ja', label: '日本語', short: '日本語' },
  ko: { hreflang: 'ko', htmlLang: 'ko', label: '한국어', short: '한국어' },
};
export type Locale = keyof typeof registry;
export const locales = Object.keys(registry) as Locale[];
export const routes = { home: '', game: 'gunmine/', faq: 'gunmine/faq/', log: 'devlog/', picks: 'picks/' };
export type Page = keyof typeof routes;
export const pages = Object.keys(routes) as Page[];

export function getLocalizedPath(locale: Locale, page: Page = 'home') {
  return `/${locale}/${routes[page]}`;
}

export function getAlternateLinks(site: URL, page: Page = 'home', languages: Locale[] = locales, suffix = '') {
  const href = (locale: Locale) => new URL(getLocalizedPath(locale, page) + suffix, site).href;
  return [
    ...languages.map(lang => ({ hreflang: registry[lang].hreflang, href: href(lang) })),
    { hreflang: 'x-default', href: href(languages.includes('en') ? 'en' : languages[0]) },
  ];
}

type Pair = [string, string];
export interface Copy {
  nav: Record<Page, string>;
  picks: { title: string; intro: string; published: string; updated: string };
  studio: string;
  intro: string;
  game: string;
  development: string;
  art: string;
  palette: [string, string, string, string];
  faq: string;
  questions: [Pair, Pair, Pair, Pair, Pair, Pair];
  log: string;
  episodes: [Pair, Pair, Pair, Pair];
}
