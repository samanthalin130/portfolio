import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per case study. Each file builds a slide in the home page
// carousel, ordered by `order`.
//
// A project whose page is a standalone static file (AuraPod's V6 build, served
// from public/projects/<slug>/) sets `staticPage: true`. The [slug] route then
// skips it, so /projects/<slug> resolves to that file instead and the URL stays
// the same from the carousel's point of view.
//
// Everything below `staticPage` is optional and drives the long-form case study
// layout. A project that supplies none of it renders the short two-column page.
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    order: z.number(),
    role: z.string(),
    timeline: z.string(),
    year: z.string(),
    overview: z.string(),
    challenge: z.string(),
    cover: z.string(),
    coverAlt: z.string(),
    showcase: z.string(),
    showcaseAlt: z.string(),
    heroImage: z.string(),
    heroAlt: z.string(),

    staticPage: z.boolean().optional(),

    platformUrl: z.string().optional(),
    platformLabel: z.string().optional(),
    sourceNote: z.string().optional(),

    // Figures shown as a row under the approach section.
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).optional(),

    // Free-form prose sections, rendered in order.
    sections: z.array(z.object({ heading: z.string(), body: z.string() })).optional(),

    // The interactive desktop showcase: one tab per screen.
    screens: z
      .array(z.object({ label: z.string(), src: z.string(), alt: z.string(), caption: z.string(), url: z.string() }))
      .optional(),

    findings: z.array(z.object({ title: z.string(), body: z.string() })).optional(),
    built: z.array(z.object({ name: z.string(), body: z.string(), url: z.string().optional() })).optional(),
    limitations: z.array(z.string()).optional(),
  }),
});

export const collections = { projects };
