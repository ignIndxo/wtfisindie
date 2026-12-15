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

// One folder per product: index.md (its description is the text) plus its photos.
const merch = defineCollection({
  loader: glob({ base: "./src/content/merch", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      /** The product's name, e.g. "WTF is Indie? T-shirt". */
      title: z.string(),
      /** Shown as written, e.g. "£20". Leave out if it isn't decided. */
      price: z.string().optional(),
      /** e.g. ["S", "M", "L", "XL"] */
      sizes: z.array(z.string()).default([]),
      /** Where to buy it. Without one, the site points people to Instagram. */
      buyUrl: z.url({ protocol: /^https$/ }).optional(),
      /** Shown instead of a button when it isn't sold online, e.g. "Buy it in person on the night." */
      buyNote: z.string().optional(),
      soldOut: z.boolean().default(false),
      /** When it was added to the site. The newest is shown first. */
      added: z.coerce.date(),
      /** The first photo is the main one. */
      photos: z.array(z.object({ file: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { zine, merch };
