import type { Copy, Locale } from './config';

const modules = import.meta.glob<Copy>('./content/*.ts', { eager: true, import: 'default' });

export function getCopy(lang: Locale) {
  const copy = modules[`./content/${lang}.ts`];
  if (!copy) throw new Error(`Missing translation for ${lang}`);
  return copy;
}
