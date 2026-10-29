import type { Metadata } from "next";

// Component Imports
import Hero from "./components/Hero";
import Newsletter from "./components/Newsletter";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import ImpactMetrics from "./components/ImpactMetrics";
import HomepageServices from "./components/HomepageServices/HomepageServices";
import BlogsWrapper from "./components/(Blog)/(homepage)/BlogsWrapper";
import VideoService from "./components/VideoService";
import PersonalImage from "@/components/(Homepage)/PersonalImage";
import Faq from "@/components/(Homepage)/Faq";
import { SITE_URL, safeJsonLd } from "@/lib/site";

// Hyper-Targeted Homepage Metadata
export const metadata: Metadata = {
  title: {
    absolute: "Freelance Web Developer in India | Shivansh Singh — Next.js Specialist",
  },
  description:
    "Hire Shivansh Singh, a freelance web developer building modern business websites, e-commerce stores, and full-stack Next.js & React applications for growing brands across India.",
  keywords: [
    "freelance web developer",
    "freelance web developer in India",
    "freelance website developer",
    "website developer for business",
    "hire a freelance web developer",
    "website developer for small business",
    "Next.js developer India",
    "custom website development",
    "ecommerce website development",
    "web development services India",
    "web developer in Saharanpur",
    "website developer in Saharanpur",
    "Saharanpur freelance web developer",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Shivansh Singh | Freelance Web Developer & Next.js Specialist",
    description:
      "Building modern, fast business websites and full-stack web applications with React, Next.js, and Tailwind CSS for clients across India.",
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh - Freelance Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivansh Singh | Freelance Web Developer in India",
    description: "High-performance full-stack web solutions and custom business websites optimized for search visibility.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function Home() {
  const homepageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "WebContractor — Shivansh Singh",
        description: "Freelance Next.js & MERN Stack Web Development Services in India",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Shivansh Singh - Freelance Web Developer",
        url: SITE_URL,
        image: `${SITE_URL}/og-image.jpg`,
        telephone: "+91-7618550475",
        priceRange: "₹₹",
        founder: {
          "@id": `${SITE_URL}/#person`,
        },
        description:
          "Freelance website development, e-commerce solutions, SEO services, and custom Next.js web applications for businesses across India, based in Saharanpur, Uttar Pradesh.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Saharanpur",
          addressRegion: "Uttar Pradesh",
          postalCode: "247001",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "City", name: "Saharanpur" },
          { "@type": "City", name: "Dehradun" },
          { "@type": "City", name: "Haridwar" },
          { "@type": "City", name: "Roorkee" },
          { "@type": "City", name: "Yamuna Nagar" },
        ],
        sameAs: [
          "https://www.instagram.com/shivanshdeveloper",
          "https://github.com/ShivanshDeveloper1",
          "https://www.linkedin.com/in/shivansh-singh-bb1b0b328/",
          "https://www.youtube.com/@Shivanshdevloper",
        ],
      },
    ],
  };

  return (
    <>
      <script
        id="homepage-structural-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homepageSchema) }}
      />

      <Hero />
      <ImpactMetrics />
      <Projects />
      <PersonalImage />

      <HomepageServices />
      <VideoService />
      <Testimonials />
      <BlogsWrapper />

      <Faq />

      <Newsletter />
    </>
  );
}
