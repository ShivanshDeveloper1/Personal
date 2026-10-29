import type { Metadata } from "next";
import AboutClient from "@/app/components/(about)/AboutClient";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute:
      "Shivansh Singh | Freelance Full-Stack, Next.js & MERN Stack Web Developer in India",
  },
  description:
    "Meet Shivansh Singh, an experienced freelance Full-Stack Web Developer in India specializing in Next.js, React, MERN Stack, custom e-commerce stores, SaaS portals, and technical SEO. Explore 80+ delivered projects, skills, and developer portfolio.",
  keywords: [
    "Shivansh Singh",
    "Shivansh Singh Web Developer",
    "shivanshdeveloper",
    "Freelance Web Developer",
    "Freelance Web Developer in India",
    "Freelance Full Stack Developer India",
    "Next.js Developer India",
    "MERN Stack Developer India",
    "React Developer Portfolio India",
    "Experienced Web Developer Portfolio",
    "Hire Next.js Developer India",
    "Hire MERN Stack Developer",
    "Custom E-commerce Website Developer",
    "Coaching Institute Website Developer",
    "Web Developer in Saharanpur",
    "Web Developer in Dehradun",
    "Web Developer in Haridwar",
  ],
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title:
      "Shivansh Singh | Freelance Next.js & MERN Stack Web Developer Portfolio",
    description:
      "Experienced freelance Full-Stack Web Developer building fast Next.js websites, MERN stack applications, e-commerce stores, and SEO-driven platforms across India.",
    images: [
      {
        url: `${SITE_URL}/Personal_Image.jpeg`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh - Freelance Next.js & MERN Stack Web Developer",
      },
    ],
    url: `${SITE_URL}/about`,
    siteName: "WebContractor — Shivansh Singh",
    locale: "en_IN",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivansh Singh | Freelance Next.js & MERN Stack Developer",
    description:
      "Full-Stack Web Developer specializing in Next.js, React, Node.js, MongoDB, and custom business websites across India.",
    images: [`${SITE_URL}/Personal_Image.jpeg`],
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/about/#profilepage`,
      url: `${SITE_URL}/about`,
      name: "Shivansh Singh — Freelance Full-Stack, Next.js & MERN Stack Developer Portfolio",
      description:
        "Official developer profile and portfolio of Shivansh Singh, a freelance Full-Stack Web Developer in India specializing in Next.js, React, Node.js, MongoDB, and SEO.",
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Shivansh Singh",
        alternateName: ["shivanshdeveloper", "WebContractor"],
        jobTitle: "Freelance Full-Stack Web Developer (Next.js & MERN Stack)",
        description:
          "Experienced freelance Full-Stack Web Developer building Next.js websites, MERN stack web applications, e-commerce stores, coaching institute portals, and SEO solutions for businesses in India and worldwide.",
        url: SITE_URL,
        image: `${SITE_URL}/Personal_Image.jpeg`,
        telephone: "+91-7618550475",
        email: "shivanshsingh4539@gmail.com",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "J.V. Jain College, Saharanpur",
        },
        sameAs: [
          "https://www.instagram.com/shivanshdeveloper",
          "https://github.com/ShivanshDeveloper1",
          "https://www.linkedin.com/in/shivansh-singh-bb1b0b328/",
          "https://www.youtube.com/@Shivanshdevloper",
          "https://x.com/Adarshs97102593",
        ],
        knowsAbout: [
          "Next.js Development",
          "React.js",
          "MERN Stack (MongoDB, Express.js, React, Node.js)",
          "Full-Stack Web Development",
          "TypeScript",
          "Tailwind CSS",
          "Custom E-Commerce Website Development",
          "Razorpay & Stripe Payment Integration",
          "Technical SEO & Local SEO",
          "Web Scraping & Browser Automation (Puppeteer & Playwright)",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Saharanpur",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#service`,
          name: "WebContractor — Shivansh Singh",
          url: SITE_URL,
        },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/about/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Shivansh Singh (@shivanshdeveloper)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shivansh Singh is an experienced freelance Full-Stack Web Developer and Next.js & MERN stack specialist based in Saharanpur, India. Through WebContractor (webcontractor.in) and @shivanshdeveloper on Instagram, he builds custom business websites, e-commerce stores, coaching institute ERP portals, and SEO-optimized web applications for clients across India and internationally.",
          },
        },
        {
          "@type": "Question",
          name: "What technologies does Shivansh Singh specialize in?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shivansh Singh specializes in Next.js (App Router, SSR/SSG), React, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB (MERN Stack), PostgreSQL, Socket.io real-time systems, Razorpay/Stripe payment gateways, and technical SEO.",
          },
        },
        {
          "@type": "Question",
          name: "How can I hire Shivansh Singh for a web development project?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can explore live projects at webcontractor.in/projects, estimate costs on webcontractor.in/pricing, download his CV at webcontractor.in/download, or contact him directly via webcontractor.in/contact, WhatsApp (+91 7618550475), or Instagram (@shivanshdeveloper).",
          },
        },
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
          name: "About Shivansh Singh",
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        id="about-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(aboutSchema),
        }}
      />

      <AboutClient />
    </>
  );
}
