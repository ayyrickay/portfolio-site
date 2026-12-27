import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    deliverable: link,
    role: z.string(),
    methods: z.string(),
    artifacts: z.array(link),
    heroClass: z.string(),
    heroAlt: z.string(),
    related: z.string().optional(),
    featuredOrder: z.number().int().positive().optional(),
    featuredDescription: z.string(),
    featuredImage: z.string(),
    featuredAlt: z.string(),
    relatedCard: z.object({
      title: z.string(),
      description: z.string(),
      image: z.string(),
      alt: z.string(),
    }).optional(),
  }),
});

export const collections = { work };
