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

  const primaryTech = project.technologies.slice(0, 4).join(", ");
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const absoluteImageUrl = project.image.startsWith("http")
    ? project.image
    : `${SITE_URL}${project.image}`;

  const keywords = [
    `${project.title} Case Study`,
    `Freelance Web Developer ${project.city || "India"}`,
    `Hire Next.js Developer ${project.city || "India"}`,
    `Freelance Full Stack Developer India`,
    `Custom ${project.categories?.[0] || "Web"} Developer`,
    ...(project.seo?.secondaryKeywords || []),
    "Freelance Website Developer India",
    "Business Website Development Case Study",
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title: `${project.title} — Web Development Case Study`,
    description: `${project.description.slice(0, 135)} Built with ${primaryTech} by freelance web developer Shivansh Singh.`,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} — Web Development Case Study | Shivansh Singh`,
      description: project.description,
      url: canonicalUrl,
      siteName: "WebContractor — Shivansh Singh Portfolio",
      type: "article",
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} - Web Development Case Study by Shivansh Singh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Web Development Case Study`,
      description: project.description,
      images: [absoluteImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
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
  const absoluteImageUrl = project.image.startsWith("http")
    ? project.image
    : `${SITE_URL}${project.image}`;

  // 3. Schema 1: CreativeWork Case Study
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    genre: project.categories?.join(", ") || "Web Development",
    keywords: project.technologies.join(", "),
    url: canonicalUrl,
    image: absoluteImageUrl,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Shivansh Singh",
      jobTitle: "Freelance Full-Stack Web Developer",
      url: SITE_URL,
    },
    ...(project.demoLink ? { workExample: { "@type": "WebSite", url: project.demoLink } } : {}),
  };

  // 4. Schema 2: Breadcrumbs
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
      <ProjectDetailClient project={project} />
    </>
  );
}
