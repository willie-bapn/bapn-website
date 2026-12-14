// News articles and photo albums are files BAPN edits through /admin.
// Each one lives in its own folder with its photos beside it, so Astro can
// resize and compress every photo when the site is built.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.string().default('News'),
      excerpt: z.string(),
      photo: image().optional(),
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      photos: z.array(image()).default([]),
      consent_checked_by: z.string().optional(),
    }),
});

export const collections = { news, gallery };
