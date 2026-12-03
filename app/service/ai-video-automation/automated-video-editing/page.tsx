import type { Metadata } from "next";
import { getAIAutomationService } from "@/data/ai-automation/content";
import { SITE_URL } from "@/lib/site";
import AIAutomationSubpage from "@/app/components/AIAutomationSubpage";

const service = getAIAutomationService("automated-video-editing");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Automated Video Editing Services",
  description: "Dummy metadata for a future automated video editing workflow services page.",
  alternates: { canonical: `${SITE_URL}/service/ai-video-automation/automated-video-editing` },
  robots: { index: false, follow: true },
};

export default function AutomatedVideoEditingPage() {
  return <AIAutomationSubpage slug={service?.slug || "automated-video-editing"} />;
}
