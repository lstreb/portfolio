import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per project in src/content/projects.
// The file name becomes the URL: my-project.md → /projects/my-project
// Set caseStudy: true and write the case study in the file body to get a detail page.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Professional', 'Academic', 'Personal']),
    year: z.string(),
    order: z.number(),
    tone: z.enum(['rose', 'powder', 'ink', 'pink', 'paper', 'teal']).default('paper'),
    featured: z.boolean().default(false),
    description: z.string(),
    tech: z.array(z.string()).default([]),
    live: z.string().url().optional(),
    repo: z.string().url().optional(),
    private: z.boolean().default(false),

    // Case study (detail page) fields
    caseStudy: z.boolean().default(false),
    tagline: z.string().optional(),
    summary: z.string().optional(),
    myRole: z.string().optional(),
    timeline: z.string().optional(),
    status: z.string().optional(),
    cover: z.string().optional(), // image path in public/, e.g. '/projects/my-project.png'
    coverCaption: z.string().optional(),
  }),
});

export const collections = { projects };
