import type { Metadata } from "next";
import ProjectsClient from "@/app/components/(project)/ProjectsClient";
import { projects } from "@/contents/projects";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Web Development Case Studies & Client Portfolio",
  description:
    "Explore live B2B website development case studies by Shivansh Singh: custom e-commerce stores, hospital portals, coaching institute ERPs, real estate platforms, and Next.js web applications.",
  keywords: [
    "hire freelance web developer India",
    "custom website development portfolio",
    "Next.js web development case studies",
    "ecommerce website developer India",
    "hospital website developer portfolio",
    "coaching institute software developer",
    "real estate website developer India",
    "MERN stack web application developer",
    "business website redesign portfolio",
  ],
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    title: "Web Development Case Studies & Client Portfolio | Shivansh Singh",
    description:
      "Review live client websites and full-stack case studies built for healthcare, e-commerce, real estate, education, and local service businesses.",
    url: `${SITE_URL}/projects`,
    siteName: "WebContractor — Shivansh Singh",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/projects/main.png`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh — B2B Web Development Projects & Case Studies Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Case Studies & Portfolio | Shivansh Singh",
    description:
      "Explore live client websites, e-commerce platforms, hospital portals, and custom Next.js applications built by Shivansh Singh.",
    creator: "@shivansh_dev",
    images: [`${SITE_URL}/projects/main.png`],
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

export default function ProjectsPage() {
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: "Web Development Case Studies & Client Portfolio | Shivansh Singh",
        description:
          "Live client websites, custom e-commerce stores, hospital portals, coaching management systems, and Next.js web applications built by Shivansh Singh.",
        inLanguage: "en-IN",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Shivansh Singh — WebContractor",
          url: SITE_URL,
        },
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/projects#itemlist`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/projects#itemlist`,
        name: "Shivansh Singh — Verified Web Development Case Studies",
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
            "@id": `${SITE_URL}/projects/${project.slug}#project`,
            name: project.title,
            headline: project.seoTitle || project.title,
            description: project.description,
            genre: project.categories?.join(", ") || "Web Development",
            keywords: [
              ...(project.focusKeywords || []),
              ...(project.technologies || []),
            ].join(", "),
            url: `${SITE_URL}/projects/${project.slug}`,
            image: project.image.startsWith("http")
              ? project.image
              : `${SITE_URL}${project.image}`,
            author: {
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: "Shivansh Singh",
              url: SITE_URL,
            },
            ...(project.demoLink ? { sameAs: project.demoLink } : {}),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/projects#breadcrumb`,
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
