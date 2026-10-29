import type { Metadata } from "next";
import { locations } from "@/data/locations";
import LocationUI from "@/app/components/LocationUI";
import { notFound } from "next/navigation";
import { SITE_URL, safeJsonLd } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

// 1. Static Generation for all valid location slugs
export async function generateStaticParams() {
  return locations.map((loc) => ({
    slug: loc.slug,
  }));
}

// 2. Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = locations.find((l) => l.slug === slug);

  if (!data) {
    return {
      title: "Location Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/locations/${data.slug}`;
  const ogImage = data.images?.[0]
    ? `${SITE_URL}${data.images[0]}`
    : `${SITE_URL}/og-image.jpg`;

  return {
    metadataBase: new URL(SITE_URL),
    title: data.title,
    description: data.description,
    keywords: [
      data.seo.primaryKeyword,
      ...data.seo.secondaryKeywords,
      ...data.serviceKeywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: canonicalUrl,
      siteName: "WebContractor — Shivansh Singh",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${data.seo.primaryKeyword} - Shivansh Singh`,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: [ogImage],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const data = locations.find((l) => l.slug === slug);

  if (!data) notFound();

  const canonicalUrl = `${SITE_URL}/locations/${data.slug}`;
  const locationImage = data.images?.[0]
    ? `${SITE_URL}${data.images[0]}`
    : `${SITE_URL}/Personal_Image.jpeg`;

  const locationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}/#service`,
        name: `${data.seo.primaryKeyword} — Website Development Services`,
        description: data.description,
        url: canonicalUrl,
        image: locationImage,
        serviceType: "Website Development & E-Commerce Services",
        provider: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#service`,
          name: "Shivansh Singh - Freelance Web Developer",
          image: `${SITE_URL}/Personal_Image.jpeg`,
          url: SITE_URL,
          telephone: "+91-7618550475",
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Saharanpur",
            addressRegion: "Uttar Pradesh",
            postalCode: "247001",
            addressCountry: "IN",
          },
          sameAs: [
            "https://www.instagram.com/shivanshdeveloper",
            "https://www.linkedin.com/in/shivansh-singh-bb1b0b328/",
            "https://github.com/ShivanshDeveloper1",
            "https://www.youtube.com/@Shivanshdevloper",
          ],
        },
        areaServed: [data.city, ...data.nearbyAreas].map((area) => ({
          "@type": "City",
          name: area,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Website Development Services in ${data.city}`,
          itemListElement: data.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.desc,
            },
          })),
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
          {
            "@type": "ListItem",
            position: 3,
            name: data.seo.primaryKeyword,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(locationSchema) }}
      />

      <LocationUI data={data} />
    </>
  );
}
