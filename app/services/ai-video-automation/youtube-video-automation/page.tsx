import type { Metadata } from "next";
import { getAIAutomationService } from "@/data/ai-automation/content";
import { SITE_URL } from "@/lib/site";
import AIAutomationSubpage from "../(components)/AIAutomationSubpage";

const service = getAIAutomationService("youtube-video-automation");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "YouTube Video Automation Workflow",
  description: "Dummy metadata for a future YouTube video automation page.",
  alternates: { canonical: `${SITE_URL}/services/ai-video-automation/youtube-video-automation` },
  robots: { index: false, follow: true },
};

export default function YouTubeVideoAutomationPage() {
  return <AIAutomationSubpage slug={service?.slug || "youtube-video-automation"} />;
}
