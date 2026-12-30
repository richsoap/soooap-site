import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { locales, type Locale } from './i18n/config';

const text = z.string().trim().min(1);
const date = z.string().date();

const picks = defineCollection({
  loader: glob({ base: './src/content/picks', pattern: '*/*.md' }),
  schema: z.object({
    title: text,
    description: text,
    locale: z.enum(locales as [Locale, ...Locale[]]),
    slugKey: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    publishedAt: date,
    updatedAt: date,
    tags: z.array(text),
    featuredGames: z.array(z.object({
      name: text,
      developer: text.optional(),
      reason: text,
      isOwnGame: z.boolean().optional(),
    }).strict()),
    draft: z.boolean().default(false),
  }).strict().refine(data => data.updatedAt >= data.publishedAt, {
    message: 'updatedAt must be on or after publishedAt',
  }),
});

export const collections = { picks };
