import HeroAnimation from "@/components/(costing)/website-cost/Hero";
import type { Metadata } from "next";
import { SITE_URL, safeJsonLd } from "@/lib/site";
import { Cost, OtherService, websiteCostFaqs } from "@/data/website-cost/service";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute:
      "Website Development Cost Calculator India (2026) | Web Design Price & Packages",
  },
  description:
    "Calculate website development cost in India instantly. Transparent freelance web developer pricing for static sites (₹5,000), business websites (₹8,000), e-commerce stores (₹25,000), and custom Next.js applications.",
  keywords: [
    "Website Cost Calculator",
    "Website Development Cost India",
    "Website Development Price in India",
    "How much does a website cost in India",
    "Freelance Web Developer Charges India",
    "E-commerce Website Cost India",
    "Business Website Cost India",
    "Small Business Website Cost India",
    "Custom Website Development Cost",
    "Next.js Website Development Cost",
    "website banwane ka kharcha",
    "website banane mein kitna kharcha aata hai",
    "ek website banane ka price",
    "online store banwane ka kharcha",
    "Web Development Cost Saharanpur",
    "Website Design Price Calculator",
  ],
  alternates: {
    canonical: `${SITE_URL}/pricing`,
  },
  openGraph: {
    title: "Website Development Cost Calculator India (2026) | Shivansh Singh",
    description:
      "Calculate accurate website development costs in India for business websites, e-commerce stores, WordPress, and custom Next.js web applications.",
    url: `${SITE_URL}/pricing`,
    siteName: "WebContractor — Shivansh Singh",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/Cost_Calculator/calculator.png`,
        width: 1200,
        height: 630,
        alt: "Website Development Cost Calculator India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Cost Calculator India (2026)",
    description:
      "Estimate website design and development pricing in India for business sites, e-commerce stores, and custom web apps.",
    images: [`${SITE_URL}/Cost_Calculator/calculator.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/pricing/#calculator`,
        name: "Website Development Cost Calculator India (2026)",
        url: `${SITE_URL}/pricing`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        description:
          "Interactive online website development cost calculator for Indian and global businesses to estimate pricing for static, dynamic, corporate, portfolio, WordPress, and e-commerce websites.",
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "State", name: "Uttar Pradesh" },
          { "@type": "City", name: "Saharanpur" },
        ],
        offers: [...Cost, ...OtherService].map((item) => ({
          "@type": "Offer",
          name: item.title,
          description: item.description || `${item.title} website development service`,
          price: String(item.Price),
          priceCurrency: "INR",
          url: `${SITE_URL}/pricing`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/pricing/#faq`,
        mainEntity: websiteCostFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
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
            name: "Website Cost Calculator & Pricing",
            item: `${SITE_URL}/pricing`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="json-ld-calculator"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <HeroAnimation />
    </div>
  );
}
