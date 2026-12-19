import { z } from "zod";

const contentBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("heading"),
    level: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    text: z.string().min(1),
  }),
  z.object({
    type: z.literal("paragraph"),
    text: z.string().min(1),
  }),
  z.object({
    type: z.literal("list"),
    items: z.array(z.string().min(1)).min(1),
  }),
]);

export const blogOutputSchema = z.object({
  post: z.object({
    metadata: z.object({
      slug: z.string().min(1),
      title: z.string().min(1),
      primaryKeyword: z.string().optional(),
      contentType: z.enum(["pillar", "supporting", "standalone"]).default("standalone"),
      pillarSlug: z.string().nullable().default(null),
      relatedSlugs: z.array(z.string()).default([]),
      tldr: z.string().default(""),
      category: z.string().default("Website Cost & ROI"),
      tags: z.array(z.string()).default([]),
      publishDate: z.string().default(""),
      readTimeMinutes: z.number().int().positive().default(6),
      featuredImage: z.null(),
      summary: z.string().default(""),
      author: z
        .object({
          name: z.string().default("Shivansh Singh"),
          url: z.string().default("https://webcontractor.in/about"),
        })
        .default({
          name: "Shivansh Singh",
          url: "https://webcontractor.in/about",
        }),
    }),
    body: z.array(contentBlockSchema).min(1),
  }),
});

export type GeneratedBlog = z.infer<typeof blogOutputSchema>;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export function parseAndValidateBlog(rawText: string): GeneratedBlog {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "");

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("The model returned invalid JSON.");
  }

  const result = blogOutputSchema.safeParse(parsed);
  if (!result.success) {
    throw new Error("The model response did not match the existing blog schema.");
  }

  const metadata = result.data.post.metadata;
  const normalizedSlug = slugify(metadata.slug || metadata.title);
  if (!normalizedSlug) {
    throw new Error("The generated post needs a valid slug.");
  }

  return {
    post: {
      ...result.data.post,
      metadata: {
        ...metadata,
        slug: normalizedSlug,
        primaryKeyword: metadata.primaryKeyword?.trim() || undefined,
        relatedSlugs: [],
        pillarSlug: metadata.contentType === "supporting" ? metadata.pillarSlug : null,
        featuredImage: null,
        publishDate: metadata.publishDate || new Date().toISOString().slice(0, 10),
        author: {
          name: metadata.author.name || "Shivansh Singh",
          url: metadata.author.url || "https://webcontractor.in/about",
        },
      },
    },
  };
}
