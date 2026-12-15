import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One folder per zine article: index.md plus its photos.
const zine = defineCollection({
  loader: glob({ base: "./src/content/zine", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      /** The page header. */
      title: z.string(),
      /** The kind of piece, e.g. "Live review". */
      section: z.string(),
      author: z.string(),
      /** One or two sentences shown on the home page. */
      teaser: z.string(),
      /** When it was added to the site. The newest article is featured first. */
      added: z.coerce.date(),
      /** The first photo is the main one. */
      photos: z
        .array(z.object({ file: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
    }),
});

export const collections = { zine };
