import type { Metadata } from "next";
import { getAIAutomationService } from "@/data/ai-automation/content";
import { SITE_URL } from "@/lib/site";
import AIAutomationSubpage from "@/app/components/AIAutomationSubpage";

const service = getAIAutomationService("ai-broll-automation");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AI B-roll Automation",
  description: "Dummy metadata for a future AI B-roll automation page.",
  alternates: { canonical: `${SITE_URL}/service/ai-video-automation/ai-broll-automation` },
  robots: { index: false, follow: true },
};

export default function AIBrollAutomationPage() {
  return <AIAutomationSubpage slug={service?.slug || "ai-broll-automation"} />;
}
