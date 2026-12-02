import type { Metadata } from "next";
import { getAIAutomationService } from "@/data/ai-automation/content";
import { SITE_URL } from "@/lib/site";
import AIAutomationSubpage from "../(components)/AIAutomationSubpage";

const service = getAIAutomationService("ai-reels-automation");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AI Reels Automation",
  description: "Dummy metadata for a future AI reels automation page.",
  alternates: { canonical: `${SITE_URL}/services/ai-video-automation/ai-reels-automation` },
  robots: { index: false, follow: true },
};

export default function AIReelsAutomationPage() {
  return <AIAutomationSubpage slug={service?.slug || "ai-reels-automation"} />;
}
