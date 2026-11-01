import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Blog } from "@/models/Blog";
import Featured from "../components/(Blog)/Featured";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Web Development & Website Cost Guides | Shivansh Singh (WebContractor)",
  description:
    "Authoritative guides on website development costs in India, healthcare and e-commerce portals, custom Next.js engineering, and hiring developers by Shivansh Singh.",
  alternates: {
    canonical: `${SITE_URL}/blogs`,
  },
  openGraph: {
    title: "Web Development & Website Cost Guides | Shivansh Singh",
    description:
      "Explore comprehensive guides on website development pricing in India, Next.js architecture, and hiring freelance developers by Shivansh Singh.",
    url: `${SITE_URL}/blogs`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh Web Development Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development & Website Cost Guides | Shivansh Singh",
    description:
      "Explore comprehensive guides on website development pricing in India, Next.js architecture, and hiring freelance developers by Shivansh Singh.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const blogIndexSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/blogs/#collection`,
      "url": `${SITE_URL}/blogs`,
      "name": "Web Development & Website Cost Guides",
      "description":
        "Authoritative guides on website development costs in India, healthcare and e-commerce portals, custom Next.js engineering, and hiring developers.",
      "publisher": {
        "@type": "Organization",
        "name": "WebContractor",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/icon.png`,
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/blogs/#breadcrumb`,
      "itemListElement": [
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
      ],
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(blogIndexSchema),
        }}
      />
      <Suspense fallback={<BlogsSkeleton />}>
        <FeaturedWrapper />
      </Suspense>
    </>
  );
}

async function FeaturedWrapper() {
  const blogs = await Blog.list(12, 0);
  return <Featured initialBlogs={blogs} />;
}

function BlogsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-80 rounded-2xl animate-pulse bg-gray-200 dark:bg-gray-800"
        />
      ))}
    </div>
  );
}
