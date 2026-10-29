import type { Metadata } from "next";
import DownloadClient from "@/app/components/(download)/DownloadClient";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute:
      "Freelance Web Developer Resume & CV | Shivansh Singh — Full-Stack Next.js & MERN Developer",
  },
  description:
    "View and download the official Full-Stack Web Developer resume (PDF) of Shivansh Singh. Experienced freelance Next.js, React, Node.js & MERN stack developer in India with 80+ delivered projects.",
  keywords: [
    "freelance web developer resume",
    "full stack web developer resume",
    "Next.js developer resume",
    "React developer resume India",
    "MERN stack developer resume PDF",
    "web developer resume India",
    "freelance website developer CV",
    "best web developer resume portfolio",
    "Shivansh Singh resume",
    "hire full stack developer India",
    "experienced web developer resume",
  ],
  alternates: {
    canonical: `${SITE_URL}/download`,
  },
  openGraph: {
    title:
      "Freelance Web Developer Resume | Shivansh Singh — Next.js & MERN Stack CV",
    description:
      "Download the official PDF resume of Shivansh Singh, freelance Full-Stack Web Developer specializing in Next.js, React, Node.js, MongoDB, e-commerce, and technical SEO.",
    url: `${SITE_URL}/download`,
    siteName: "WebContractor — Shivansh Singh",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh - Freelance Full-Stack Web Developer Resume",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web Developer Resume | Shivansh Singh (Next.js & MERN)",
    description:
      "View and download the official Full-Stack Web Developer CV of Shivansh Singh (Next.js, React, Node.js, MongoDB & SEO).",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const resumeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DigitalDocument",
      "@id": `${SITE_URL}/download/#resume`,
      name: "Shivansh Singh — Freelance Full-Stack Web Developer Resume (Next.js & MERN Stack)",
      description:
        "Official professional resume and curriculum vitae (PDF) of Shivansh Singh, a freelance Full-Stack Web Developer in India specializing in Next.js, React, Node.js, MongoDB, e-commerce platforms, and technical SEO.",
      url: `${SITE_URL}/download`,
      contentUrl: `${SITE_URL}/resume.pdf`,
      fileFormat: "application/pdf",
      inLanguage: "en-IN",
      keywords:
        "Freelance Web Developer Resume, Full-Stack Developer CV, Next.js Developer Resume, MERN Stack Developer Resume, React Developer India",
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Shivansh Singh",
        jobTitle: "Freelance Full-Stack Web Developer (Next.js & MERN Stack)",
        url: SITE_URL,
        telephone: "+91-7618550475",
        email: "shivanshsingh4539@gmail.com",
        sameAs: [
          "https://github.com/ShivanshDeveloper1",
          "https://www.linkedin.com/in/shivansh-singh-bb1b0b328/",
          "https://www.instagram.com/shivanshdeveloper",
          "https://www.youtube.com/@Shivanshdevloper",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Saharanpur",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
      },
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
          name: "Developer Resume & CV",
          item: `${SITE_URL}/download`,
        },
      ],
    },
  ],
};

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(resumeSchema),
        }}
      />
      <DownloadClient />
    </>
  );
}
