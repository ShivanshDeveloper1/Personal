import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Social Media Marketing & Video Ad Services",
  description:
    "Social media marketing, short-form video editing, and Meta & Google ad campaign management for businesses, educators, and growing brands in India.",
  alternates: {
    canonical: `${SITE_URL}/service/social-media-service`,
  },
  openGraph: {
    title: "Social Media Marketing & Video Ad Services | Shivansh Singh",
    description:
      "Turn content into leads and clients with strategic social media management, video editing, and performance ad campaigns.",
    url: `${SITE_URL}/service/social-media-service`,
    siteName: "WebContractor — Shivansh Singh",
    type: "website",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function SocialMediaServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
