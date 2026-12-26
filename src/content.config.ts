import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pipelines = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pipelines' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    runtime: z.enum(['browser', 'streamlit', 'gradio', 'colab', 'local']),
    category: z.enum([
      'Bioinformatics & Immunology',
      'Manuscript & Writing',
      'Data Analysis',
      'ML & AI',
      'Automation',
    ]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    isTemplate: z.boolean().default(false),
    order: z.number().default(50),
    launchPath: z.string().optional(), // Internal site path like /tools/docx-cleaner/
    launchUrl: z.string().url().optional(), // External free web app URL (Streamlit, HF Space, Colab)
    repoUrl: z.string().url().optional(), // Public GitHub repository URL
    image: z.string().optional(), // Optional Canva image in public/images/...
    imageAlt: z.string().optional(),
    privacyNote: z.string().optional(),
    updated: z.string().optional(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(50),
    updated: z.string().optional(),
  }),
});

export const collections = { pipelines, guides };
