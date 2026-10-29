import type { Metadata } from "next";
import ProjectsClient from "@/app/components/(project)/ProjectsClient";
import { projects } from "@/contents/projects";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Web Development Projects & Client Portfolio",
  description:
    "Explore live website development projects by freelance web developer Shivansh Singh, including e-commerce stores, coaching institute management systems, real estate platforms, and Next.js web applications.",
  keywords: [
    "freelance web developer portfolio",
    "website development projects India",
    "Next.js projects portfolio",
    "React developer case studies",
    "MERN stack web applications India",
    "ecommerce website developer portfolio",
    "business website examples India",
    "coaching institute website developer",
  ],
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    title: "Web Development Projects & Client Portfolio | Shivansh Singh",
    description:
      "Browse live website case studies spanning e-commerce stores, coaching institute management portals, real estate price tools, and custom Next.js applications.",
    url: `${SITE_URL}/projects`,
    siteName: "WebContractor — Shivansh Singh",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/projects/main.png`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh Web Development Project Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Projects & Portfolio | Shivansh Singh",
    description:
      "Review live client websites and full-stack case studies built with Next.js, React, and Node.js.",
    images: [`${SITE_URL}/projects/main.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProjectsPage() {
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Shivansh Singh — Web Development Project Portfolio",
        description:
          "Live client websites, e-commerce platforms, and custom full-stack web applications built by Shivansh Singh.",
        url: `${SITE_URL}/projects`,
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/projects/${project.slug}`,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: `${SITE_URL}/projects/${project.slug}`,
            image: project.image.startsWith("http")
              ? project.image
              : `${SITE_URL}${project.image}`,
            author: {
              "@type": "Person",
              name: "Shivansh Singh",
              url: SITE_URL,
            },
            ...(project.demoLink ? { sameAs: project.demoLink } : {}),
          },
        })),
      },
      {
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
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(portfolioSchema),
        }}
      />
      <ProjectsClient />
    </>
  );
}
