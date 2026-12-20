import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    category: z.enum(['Admitere', 'Conferință', 'Studenți', 'Anunț']),
    link: z.string().url().optional(),
  }),
});

const newsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news-en' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    category: z.enum(['Admission', 'Conference', 'Students', 'Announcement']),
    link: z.string().url().optional(),
  }),
});

export const collections = { news, newsEn };
