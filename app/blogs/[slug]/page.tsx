import React from "react";
import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { Blog } from "@/models/Blog";
import BlogClientWrapper from "@/app/components/(Blog)/BlogClientWrapper";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const revalidate = 3600;

const getVerifiedPath = (originalPath: string) => {
  if (!originalPath) return "/main.png";
  if (originalPath.startsWith("http")) return originalPath;

  let clean = originalPath.replace("uploads/", "");
  clean = clean.replace(/^\.?\//, "");

  try {
    const publicDir = path.join(process.cwd(), "public");
    const fullPath = path.join(publicDir, clean);

    if (fs.existsSync(fullPath)) {
      return `/${clean}`;
    } else {
      return "/main.png";
    }
  } catch (error) {
    return "/main.png";
  }
};

const getSeoUrl = (path: string) => {
  const verifiedPath = getVerifiedPath(path);
  if (verifiedPath.startsWith("http")) return verifiedPath;
  return `${SITE_URL}${verifiedPath}`;
};

const getPost = cache((slug: string) => Blog.getBySlug(slug));

const getDisplayUrl = (path: string) => {
  return getVerifiedPath(path);
};

// 1. DYNAMIC SEO METADATA
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const decodedSlug = decodeURIComponent(resolvedParams.slug);

  const postData = await getPost(decodedSlug);
  if (!postData) return { title: "Post Not Found | Shivansh Singh" };

  const { metadata } = postData.post;
  const seoImageUrl = getSeoUrl(metadata?.featuredImage?.url || "");
  const authorName = metadata?.author?.name || "Shivansh Singh";
  const postUrl = `${SITE_URL}/blogs/${decodedSlug}`;

  const keywordsList =
    metadata?.tags && metadata.tags.length > 0
      ? metadata.tags
      : [
          metadata?.category || "Website Cost & ROI",
          "Website Development Cost India",
          "Next.js Developer India",
          "WebContractor",
        ];

  return {
    title: `${metadata?.title} | Shivansh Singh (WebContractor)`,
    description: metadata?.summary,
    authors: [{ name: authorName, url: `${SITE_URL}/about` }],
    keywords: keywordsList.join(", "),
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: metadata?.title,
      description: metadata?.summary,
      url: postUrl,
      siteName: "Shivansh Singh — WebContractor",
      images: [
        {
          url: seoImageUrl,
          width: 1200,
          height: 630,
          alt: metadata?.featuredImage?.altText || metadata?.title,
        },
      ],
      type: "article",
      publishedTime: metadata?.publishDate,
      modifiedTime: postData.updatedAt || metadata?.publishDate,
      authors: [authorName],
      tags: metadata?.tags || [],
      section: metadata?.category || "Website Cost & ROI",
    },
    twitter: {
      card: "summary_large_image",
      title: metadata?.title,
      description: metadata?.summary,
      images: [seoImageUrl],
      creator: "@shivansh_dev",
    },
  };
}

// 2. SERVER COMPONENT
export default async function SingleBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const decodedSlug = decodeURIComponent(resolvedParams.slug);

  const postData = await getPost(decodedSlug);
  if (!postData) notFound();

  const { metadata, body } = postData.post;
  const postUrl = `${SITE_URL}/blogs/${decodedSlug}`;

  const seoImageUrl = getSeoUrl(metadata.featuredImage?.url || "");
  const displayImageUrl = getDisplayUrl(metadata.featuredImage?.url || "");

  const cleanMetadata = {
    ...metadata,
    featuredImage: { ...metadata.featuredImage, url: displayImageUrl },
  };

  const related = await Blog.getRelatedBundle(metadata);

  const withImg = (c: any) => ({ ...c, image: getDisplayUrl(c.image) });

  const relatedForUI = {
    pillar: related.pillar ? withImg(related.pillar) : null,
    cluster: related.cluster.map(withImg),
    more: related.more.map(withImg),
  };

  const authorName = metadata.author?.name || "Shivansh Singh";
  const authorUrl = metadata.author?.url || `${SITE_URL}/about`;
  const datePublished = metadata.publishDate || "2026-11-01";
  const dateModified = postData.updatedAt || datePublished;

  // 1. BlogPosting Schema
  const articleJsonLd = {
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl,
    },
    "headline": metadata.title,
    "description": metadata.summary,
    "image": [seoImageUrl],
    "datePublished": datePublished,
    "dateModified": dateModified,
    "inLanguage": "en-IN",
    "articleSection": metadata.category || "Website Cost & ROI",
    "keywords": (metadata.tags || []).join(", "),
    "author": {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      "name": authorName,
      "url": authorUrl,
    },
    "publisher": {
      "@type": "Organization",
      "name": "WebContractor",
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/icon.png`,
      },
    },
  };

  // 2. BreadcrumbList Schema (Hierarchy aware)
  const breadcrumbElements: any[] = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": SITE_URL,
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": `${SITE_URL}/blogs`,
    },
  ];

  if (metadata.contentType === "supporting" && related.pillar) {
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": 3,
      "name": related.pillar.title,
      "item": `${SITE_URL}/blogs/${related.pillar.slug}`,
    });
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": 4,
      "name": metadata.title,
      "item": postUrl,
    });
  } else {
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": 3,
      "name": metadata.title,
      "item": postUrl,
    });
  }

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    "@id": `${postUrl}#breadcrumb`,
    "itemListElement": breadcrumbElements,
  };

  // 3. Strict FAQ Schema Logic (only if valid Q&A blocks exist)
  const faqBlock = body.find(
    (block: any) => block.type === "list" && Array.isArray(block.items)
  );
  const faqItems: string[] = faqBlock ? faqBlock.items : [];

  const validQuestions = faqItems
    .map((item) => {
      const cleanItem = item.replace(/\*\*/g, "").trim();
      const parts = cleanItem.split("?");
      if (parts.length < 2) return null;

      const question = parts[0].trim();
      const answer = parts.slice(1).join("?").trim();

      if (question.length >= 6 && answer.length >= 10) {
        return {
          "@type": "Question",
          "name": `${question}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": answer,
          },
        };
      }
      return null;
    })
    .filter(Boolean);

  const faqJsonLd =
    validQuestions.length > 0
      ? {
          "@type": "FAQPage",
          "@id": `${postUrl}#faq`,
          "mainEntity": validQuestions,
        }
      : null;

  // 4. Combined Schema Graph
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [articleJsonLd, breadcrumbJsonLd, faqJsonLd].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(jsonLdGraph),
        }}
      />
      <BlogClientWrapper
        metadata={cleanMetadata}
        body={body}
        related={relatedForUI}
      />
    </>
  );
}
