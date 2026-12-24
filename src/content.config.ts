import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({
    base: './src/content/pages',
    pattern: '**/*.md',
  }),
});

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.md',
  }),
  schema: z.object({
    description: z.string().trim().min(1),
    date: z.iso.date(),
    translationKey: z.string().trim().min(1).optional(),
  }),
});

export const collections = { pages, blog };
