// app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/contents/projects";
import ProjectDetailClient from "@/app/components/(project)/ProjectDetailClient";
import { SITE_URL, safeJsonLd } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

// 1. Static Generation for speed & SEO indexing
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// 2. Dynamic Case Study Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];
  const primaryTech =
    technologies.slice(0, 4).join(", ") || "Next.js, React, and Node.js";
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const rawImage = project.image || "/projects/main.png";
  const absoluteImageUrl = rawImage.startsWith("http")
    ? rawImage
    : `${SITE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  const title =
    project.seoTitle?.trim() ||
    `${project.title} — Web Development Case Study`;

  const description =
    project.seoDescription?.trim() ||
    `${(project.description || "").slice(0, 135)} Built with ${primaryTech} by freelance web developer Shivansh Singh.`;

  const keywords = Array.from(
    new Set([
      ...(project.focusKeywords ?? []),
      ...(project.seo?.secondaryKeywords ?? []),
      `${project.title} Case Study`,
      `Custom ${project.categories?.[0] || "Web"} Website Developer`,
      `Freelance Web Developer ${project.city || "India"}`,
      `Hire Next.js Developer ${project.city || "India"}`,
      "Freelance Full Stack Developer India",
      "Business Website Development Case Study",
    ])
  );

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [{ name: "Shivansh Singh", url: SITE_URL }],
    creator: "Shivansh Singh",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Shivansh Singh`,
      description,
      url: canonicalUrl,
      siteName: "WebContractor — Shivansh Singh Portfolio",
      locale: "en_IN",
      type: "article",
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.categories?.slice(0, 2).join(" & ") || "Web Development"} Case Study by Shivansh Singh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Shivansh Singh`,
      description,
      creator: "@shivansh_dev",
      images: [absoluteImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const rawImage = project.image || "/projects/main.png";
  const absoluteImageUrl = rawImage.startsWith("http")
    ? rawImage
    : `${SITE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  const allKeywords = Array.from(
    new Set([
      ...(project.focusKeywords ?? []),
      ...(project.seo?.secondaryKeywords ?? []),
      ...(project.technologies ?? []),
    ])
  ).join(", ");

  // 3. Schema 1: CreativeWork Case Study + WebPage
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${canonicalUrl}#project`,
    name: project.title,
    headline: project.seoTitle || `${project.title} — Web Development Case Study`,
    description: project.description,
    genre: project.categories?.join(", ") || "Web Development",
    keywords: allKeywords,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    image: {
      "@type": "ImageObject",
      url: absoluteImageUrl,
      caption: `${project.title} — ${project.categories?.join(", ") || "Web Development"} Case Study by Shivansh Singh`,
    },
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Shivansh Singh",
      jobTitle: "Freelance Full-Stack Web Developer",
      url: SITE_URL,
    },
    creator: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Shivansh Singh",
      url: SITE_URL,
    },
    ...(project.city
      ? {
          locationCreated: {
            "@type": "Place",
            name: project.city,
          },
        }
      : {}),
    ...(project.sections && project.sections.length > 0
      ? {
          hasPart: project.sections.map((section) => ({
            "@type": "WebPageElement",
            name: section.heading,
            description: section.paragraph,
          })),
        }
      : {}),
    ...(project.demoLink
      ? {
          workExample: {
            "@type": "WebSite",
            name: project.title,
            url: project.demoLink,
          },
          sameAs: project.demoLink,
        }
      : {}),
  };

  // 4. Schema 2: Breadcrumbs
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${SITE_URL}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqLd =
    project.faqs && project.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          mainEntity: project.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(jsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(breadcrumbLd),
        }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(faqLd),
          }}
        />
      )}
      <ProjectDetailClient project={project} />
    </>
  );
}
