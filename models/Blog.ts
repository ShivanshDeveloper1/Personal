import mongoose, { Schema, model, models } from "mongoose";
import dbConnect from "@/lib/db";

// 1. Schema Definition
const blogSchema = new Schema(
  {
    post: {
      metadata: {
        slug: { type: String, required: true, index: true, unique: true },
        title: { type: String, required: true },
        primaryKeyword: {
          type: String,
          unique: true,
          sparse: true,
          trim: true,
          index: true,
        },
        contentType: {
          type: String,
          enum: ["pillar", "supporting", "standalone"],
          default: "standalone",
        },
        pillarSlug: {
          type: String,
          default: null,
          index: true,
        },
        relatedSlugs: {
          type: [String],
          default: [],
        },
        tldr: {
          type: String,
          default: "",
        },
        category: {
          type: String,
          default: "Website Cost & ROI",
        },
        tags: { type: [String], default: [] },
        publishDate: String,
        readTimeMinutes: Number,
        featuredImage: {
          url: String,
          altText: String,
        },
        summary: String,

        author: {
          name: { type: String, default: "Shivansh Singh" },
          url: { type: String, default: "https://webcontractor.in/about" },
        },
      },
      body: { type: Array, default: [] },
    },
  },
  { timestamps: true, strict: false }
);

// 2. Model Singleton
const BlogModel =
  models.Portfolio || model("Portfolio", blogSchema, "Portfolio");

const CARD_PROJECTION = {
  _id: 0,
  "post.metadata.slug": 1,
  "post.metadata.title": 1,
  "post.metadata.summary": 1,
  "post.metadata.category": 1,
  "post.metadata.contentType": 1,
  "post.metadata.pillarSlug": 1,
  "post.metadata.primaryKeyword": 1,
  "post.metadata.publishDate": 1,
  "post.metadata.readTimeMinutes": 1,
  "post.metadata.featuredImage": 1,
};

function toCard(doc: any) {
  const m = doc?.post?.metadata ?? {};
  return {
    slug: m.slug as string,
    title: m.title as string,
    summary: (m.summary ?? "") as string,
    category: (m.category ?? "") as string,
    contentType: (m.contentType ?? "standalone") as string,
    pillarSlug: (m.pillarSlug ?? null) as string | null,
    primaryKeyword: (m.primaryKeyword ?? "") as string,
    publishDate: (m.publishDate ?? "") as string,
    readTimeMinutes: (m.readTimeMinutes ?? 0) as number,
    image: (m.featuredImage?.url ?? "") as string,
    imageAlt: (m.featuredImage?.altText ?? m.title ?? "") as string,
  };
}

export type BlogCard = ReturnType<typeof toCard>;

export class Blog {
  static async save(blogData: any | any[]) {
    await dbConnect();
    if (Array.isArray(blogData)) {
      await BlogModel.insertMany(blogData);
    } else {
      await BlogModel.create(blogData);
    }
    return { success: true };
  }

  static async list(limit = 8, skip = 0) {
    await dbConnect();
    const results = await BlogModel.find({})
      .sort({ "post.metadata.publishDate": -1 })
      .skip(skip)
      .limit(limit)
      .lean()
      .exec();

    return results.map(serializeDoc);
  }

  static async listAll() {
    await dbConnect();
    const results = await BlogModel.find({})
      .sort({ "post.metadata.publishDate": -1 })
      .lean()
      .exec();

    return results.map(serializeDoc);
  }

  static async getPillars(): Promise<BlogCard[]> {
    await dbConnect();
    const docs = await BlogModel.find(
      { "post.metadata.contentType": "pillar" },
      CARD_PROJECTION
    )
      .sort({ "post.metadata.publishDate": -1 })
      .lean()
      .exec();

    return docs.map(toCard);
  }

  static async getBySlug(slug: string) {
    await dbConnect();
    const result = await BlogModel.findOne({
      "post.metadata.slug": slug,
    })
      .lean()
      .exec();

    if (!result) return null;
    return serializeDoc(result);
  }

  static async updateBySlug(originalSlug: string, blogData: any) {
    await dbConnect();
    const updated = await BlogModel.findOneAndUpdate(
      { "post.metadata.slug": originalSlug },
      { $set: { post: blogData.post } },
      { new: true }
    )
      .lean()
      .exec();

    if (!updated) return null;
    return { success: true, doc: serializeDoc(updated) };
  }

  static async checkKeywordConflict(
    keyword: string,
    excludeSlug?: string
  ): Promise<{ conflict: boolean; post?: { title: string; slug: string } }> {
    const clean = (keyword || "").trim();
    if (!clean) return { conflict: false };

    await dbConnect();
    const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const query: any = {
      "post.metadata.primaryKeyword": { $regex: new RegExp(`^${escaped}$`, "i") },
    };

    if (excludeSlug) {
      query["post.metadata.slug"] = { $ne: excludeSlug };
    }

    const existing: any = await BlogModel.findOne(query, {
      "post.metadata.title": 1,
      "post.metadata.slug": 1,
    })
      .lean()
      .exec();

    if (!existing) return { conflict: false };

    return {
      conflict: true,
      post: {
        title: existing?.post?.metadata?.title || "Existing Post",
        slug: existing?.post?.metadata?.slug || "",
      },
    };
  }

  static async deleteBySlug(slug: string) {
    await dbConnect();
    return await BlogModel.findOneAndDelete({
      "post.metadata.slug": slug,
    });
  }

  static async getSitemapData() {
    try {
      await dbConnect();
      const docs = await BlogModel.find(
        {},
        {
          "post.metadata.slug": 1,
          "post.metadata.contentType": 1,
          "post.metadata.publishDate": 1,
          updatedAt: 1,
        }
      )
        .lean()
        .exec();

      return docs
        .map((d: any) => {
          const m = d?.post?.metadata ?? {};
          return {
            slug: m.slug as string,
            contentType: (m.contentType ?? "standalone") as string,
            publishDate: (m.publishDate ?? "") as string,
            updatedAt: d?.updatedAt ? new Date(d.updatedAt).toISOString() : null,
          };
        })
        .filter((d: any) => Boolean(d.slug));
    } catch (err) {
      console.error("Failed to fetch sitemap blog data:", err);
      return [];
    }
  }

  static async getCardsBySlugs(slugs: string[]): Promise<BlogCard[]> {
    if (!slugs.length) return [];
    await dbConnect();

    const docs = await BlogModel.find(
      { "post.metadata.slug": { $in: slugs } },
      CARD_PROJECTION
    )
      .lean()
      .exec();

    const bySlug = new Map(docs.map((d: any) => [d.post.metadata.slug, toCard(d)]));
    return slugs.map((s) => bySlug.get(s)).filter(Boolean) as BlogCard[];
  }

  static async getSupportingByPillar(
    pillarSlug: string,
    excludeSlug: string,
    limit = 12
  ): Promise<BlogCard[]> {
    await dbConnect();
    const docs = await BlogModel.find(
      {
        "post.metadata.pillarSlug": pillarSlug,
        "post.metadata.slug": { $ne: excludeSlug },
      },
      CARD_PROJECTION
    )
      .sort({ "post.metadata.publishDate": -1 })
      .limit(limit)
      .lean()
      .exec();
    return docs.map(toCard);
  }

  static async getByCategory(
    category: string,
    excludeSlugs: string[],
    limit = 3
  ): Promise<BlogCard[]> {
    if (!category || limit <= 0) return [];
    await dbConnect();
    const docs = await BlogModel.find(
      {
        "post.metadata.category": category,
        "post.metadata.slug": { $nin: excludeSlugs },
      },
      CARD_PROJECTION
    )
      .sort({ "post.metadata.publishDate": -1 })
      .limit(limit)
      .lean()
      .exec();
    return docs.map(toCard);
  }

  static async getRelatedBundle(m: any) {
    const type: string = m.contentType ?? "standalone";
    const slug: string = m.slug;

    const [sidebar, related] = await Promise.all([
      (async () => {
        if (type === "supporting" && m.pillarSlug) {
          const [pillarArr, siblings] = await Promise.all([
            this.getCardsBySlugs([m.pillarSlug]),
            this.getSupportingByPillar(m.pillarSlug, slug, 5),
          ]);
          return { pillar: pillarArr[0] ?? null, cluster: siblings };
        }
        if (type === "pillar") {
          return {
            pillar: null,
            cluster: await this.getSupportingByPillar(slug, slug, 12),
          };
        }
        return { pillar: null, cluster: [] as BlogCard[] };
      })(),

      this.getCardsBySlugs(
        (m.relatedSlugs ?? []).filter((s: string) => s !== slug).slice(0, 3)
      ),
    ]);

    let more = related;
    if (more.length < 3) {
      const exclude = [
        slug,
        ...(sidebar.pillar ? [sidebar.pillar.slug] : []),
        ...more.map((c) => c.slug),
      ];
      const fill = await this.getByCategory(m.category, exclude, 3 - more.length);
      more = [...more, ...fill];
    }

    return { pillar: sidebar.pillar, cluster: sidebar.cluster, more };
  }
}

function serializeDoc(doc: any) {
  return {
    ...doc,
    _id: doc._id.toString(),
    slug: doc.post?.metadata?.slug || null,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}
