import type { Metadata } from "next";
import { getAIAutomationService } from "@/data/ai-automation/content";
import { SITE_URL } from "@/lib/site";
import AIAutomationSubpage from "../(components)/AIAutomationSubpage";

const service = getAIAutomationService("podcast-to-shorts");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Podcast to Shorts Automation Service",
  description: "Dummy metadata for a future podcast-to-shorts automation page.",
  alternates: { canonical: `${SITE_URL}/services/ai-video-automation/podcast-to-shorts` },
  robots: { index: false, follow: true },
};

export default function PodcastToShortsPage() {
  return <AIAutomationSubpage slug={service?.slug || "podcast-to-shorts"} />;
}
