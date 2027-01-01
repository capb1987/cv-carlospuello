import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/proyectos" }),
  schema: z.object({
    badge: z.string(),
    title: z.string(),
    subtitle: z.string(),
    url: z.url(),
    tags: z.array(z.string()),
  }),
});

export const collections = {
  proyectos,
};
