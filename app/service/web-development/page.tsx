import type { Metadata } from "next";
import ServicesUI from "@/app/components/ClientComponent";
import { SITE_URL, safeJsonLd } from "@/lib/site";

// ─── SEO METADATA (NATIONAL INDIA TARGETING) ─────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Freelance Web Developer in India | Custom Business & E-Commerce Websites",
  description:
    "Hire Shivansh Singh, a freelance web developer in India building fast, mobile-first business websites, e-commerce stores, and custom Next.js web applications. Free consultation on WhatsApp.",
  keywords: [
    "freelance web developer",
    "freelance web developer in India",
    "freelance website developer",
    "website developer for business",
    "hire a freelance web developer",
    "website developer for small business",
    "custom website development India",
    "ecommerce website developer India",
    "Next.js developer India",
    "React developer India",
    "business website developer",
  ],
  alternates: {
    canonical: `${SITE_URL}/service/web-development`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/service/web-development`,
    title: "Freelance Web Developer in India | Custom Business & E-Commerce Websites",
    description:
      "Fast, mobile-first business websites, custom e-commerce stores & Next.js web development for Indian businesses. Free WhatsApp consultation.",
    siteName: "WebContractor — Shivansh Singh",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Freelance Web Developer in India - Shivansh Singh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web Developer in India | Custom Business & E-Commerce Websites",
    description:
      "Fast, mobile-first business websites, e-commerce stores & Next.js web development for Indian businesses.",
    images: [`${SITE_URL}/og-image.jpg`],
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

// ─── JSON-LD SCHEMA ───────────────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/service/web-development/#service`,
      name: "Freelance Web Development Services in India",
      serviceType: [
        "Custom Business Website Development",
        "E-Commerce Website Development",
        "Next.js & React Web Application Development",
        "Technical & Local SEO Optimization",
      ],
      description:
        "Freelance website development, e-commerce stores, and custom Next.js & MERN stack web applications built for businesses across India.",
      url: `${SITE_URL}/service/web-development`,
      provider: {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Shivansh Singh - Freelance Web Developer",
        url: SITE_URL,
        telephone: "+91-7618550475",
        priceRange: "₹₹",
        image: `${SITE_URL}/og-image.jpg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Saharanpur",
          addressRegion: "Uttar Pradesh",
          postalCode: "247001",
          addressCountry: "IN",
        },
        sameAs: [
          "https://github.com/ShivanshDeveloper1",
          "https://www.linkedin.com/in/shivansh-singh-bb1b0b328/",
          "https://www.instagram.com/shivanshdeveloper",
          "https://www.youtube.com/@Shivanshdevloper",
        ],
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Website Development Packages",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Standard Plan — Business Website",
              description:
                "5-page responsive dynamic business website with domain, cloud hosting, SSL, admin access, and SEO-friendly setup.",
            },
            price: "7999",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Premium Design E-Commerce Plan",
              description:
                "Full e-commerce website with product listings, payment gateway integration, admin dashboard, and Google Search Console setup.",
            },
            price: "21999",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Plan — Tailored Web Application",
              description:
                "Custom full-stack web application and bespoke website architecture tailored to specific business requirements.",
            },
          },
        ],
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
          name: "Web Development Services",
          item: `${SITE_URL}/service/web-development`,
        },
      ],
    },
  ],
};

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <ServicesUI />
    </>
  );
}
