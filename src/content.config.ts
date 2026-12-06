import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudy = z.object({
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  stack: z.array(z.string()),
  featured: z.boolean().optional(),
  links: z.object({ github: z.string().optional(), demo: z.string().optional() }).optional(),
});

export const collections = {
  projects: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/projects' }), schema: caseStudy }),
  tools: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/tools' }), schema: caseStudy }),
};
