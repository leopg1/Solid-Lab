import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const gallery = defineCollection({
  loader: glob({ base: './src/content/gallery', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    lane: z.enum(['piese', 'figurine']),
    material: z.string(),
    dimensions: z.string(),
    use: z.string(),
    cover: z.string().optional(),
    altRo: z.string(),
    order: z.number().int().nonnegative(),
    span: z.enum(['1', '2']).default('1'),
  }),
});

export const collections = { gallery };
