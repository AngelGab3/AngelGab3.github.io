import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const simEnum = z.enum([
  'manifold',
  'bloch',
  'diffraction',
  'som-galaxy',
  'latent-flow',
  'vision-scan',
  'orbital-forecast',
  'hocl-control',
  'pcb-signal',
  'swift-orbit',
]);

const stringOrNum = z.union([z.string(), z.number()]).transform((v) => String(v));

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title_es: z.string(),
    title_en: z.string(),
    summary_es: z.string(),
    summary_en: z.string(),
    category: z.enum(['physics', 'ai', 'hardware', 'ios']),
    date: stringOrNum.default('2026'),
    order: z.number().default(10),
    featured: z.boolean().default(false),
    badge_es: z.string().optional(),
    badge_en: z.string().optional(),
    formula: z.string().optional(),
    sim: simEnum.default('manifold'),
    cover: z.string().optional(),
    cover_position: z.enum(['center', 'top']).default('center'),
    gallery: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    github: z.string().optional(),
    secondary_repo: z.string().optional(),
    secondary_label_es: z.string().optional(),
    secondary_label_en: z.string().optional(),
    instagram: z.string().optional(),
    metrics_es: z.array(z.string()).default([]),
    metrics_en: z.array(z.string()).default([]),
    body_en: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title_es: z.string(),
    title_en: z.string(),
    kind: z.enum(['research', 'lecture']).default('research'),
    period_es: stringOrNum,
    period_en: stringOrNum,
    role_es: z.string(),
    role_en: z.string(),
    institution: z.string().default('UDLAP'),
    supervisor: z.string().optional(),
    badge_es: z.string().optional(),
    badge_en: z.string().optional(),
    order: z.number().default(10),
    summary_es: z.string(),
    summary_en: z.string(),
    tags: z.array(z.string()).default([]),
    repo_primary: z.string().optional(),
    repo_primary_label_es: z.string().optional(),
    repo_primary_label_en: z.string().optional(),
    repo_secondary: z.string().optional(),
    repo_secondary_label_es: z.string().optional(),
    repo_secondary_label_en: z.string().optional(),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    body_en: z.string().optional(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title_es: z.string(),
    title_en: z.string(),
    year: z.coerce.number(),
    sort_date: stringOrNum,
    date_es: stringOrNum,
    date_en: stringOrNum,
    kind: z.enum(['talk', 'workshop', 'conference', 'award', 'volunteering']),
    venue_es: z.string(),
    venue_en: z.string(),
    badge_es: z.string().optional(),
    badge_en: z.string().optional(),
    summary_es: z.string(),
    summary_en: z.string(),
    link: z.string().optional(),
    link_label_es: z.string().optional(),
    link_label_en: z.string().optional(),
    instagram: z.string().optional(),
    photos: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, research, events };
