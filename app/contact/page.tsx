import type { Metadata } from "next";
import ContactClient from "@/app/components/(contact)/ContactForm";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute: "Contact Shivansh Singh | Hire a Freelance Web Developer in India",
  },
  description:
    "Get in touch with Shivansh Singh, a freelance Full-Stack Web Developer building Next.js websites, custom e-commerce stores, and business portals across India and in Saharanpur, Haridwar & Dehradun.",
  keywords: [
    "Contact Shivansh Singh",
    "Hire a freelance web developer",
    "Freelance web developer in India",
    "Contact Web Developer Saharanpur",
    "Web Developer in Saharanpur",
    "Website Developer in Saharanpur",
    "Freelance Web Developer in Saharanpur",
    "Web Developer in Haridwar",
    "Web Developer in Dehradun",
    "Next.js Developer India",
    "Business Website Developer",
    "Custom Website Development",
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Shivansh Singh | Freelance Full-Stack Web Developer",
    description:
      "Ready to launch or upgrade your business website? Contact Shivansh Singh for fast Next.js sites, custom e-commerce stores, coaching institute portals, or SEO services.",
    url: `${SITE_URL}/contact`,
    siteName: "WebContractor — Shivansh Singh",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Contact Shivansh Singh - Freelance Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Shivansh Singh | Freelance Web Developer",
    description:
      "Get in touch for custom high-performance website development, e-commerce stores, and technical SEO services.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const unifiedSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact/#contactpage`,
      name: "Contact Shivansh Singh — Freelance Web Developer",
      url: `${SITE_URL}/contact`,
      description:
        "Get in touch with Shivansh Singh for custom business websites, e-commerce platforms, Next.js web applications, and SEO services.",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Shivansh Singh - Freelance Web Developer",
      url: SITE_URL,
      image: `${SITE_URL}/og-image.jpg`,
      founder: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Shivansh Singh",
      },
      telephone: "+91-7618550475",
      email: "shivanshsingh4539@gmail.com",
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
        { "@type": "City", name: "Haridwar" },
        { "@type": "City", name: "Dehradun" },
        { "@type": "City", name: "Roorkee" },
        { "@type": "City", name: "Yamuna Nagar" },
      ],
      sameAs: [
        "https://github.com/ShivanshDeveloper1",
        "https://www.linkedin.com/in/shivansh-singh-bb1b0b328/",
        "https://www.instagram.com/shivanshdeveloper",
        "https://www.youtube.com/@Shivanshdevloper",
      ],
      serviceType: [
        "Website Development",
        "Ecommerce Development",
        "SEO Services",
        "Next.js Development",
        "React Development",
      ],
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
          name: "Contact",
          item: `${SITE_URL}/contact`,
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(unifiedSchema),
        }}
      />
      <ContactClient />
    </>
  );
}
