import AIAutomationSubpage from "@/app/components/AIAutomationSubpage";

type AIAutomationSlugPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AIAutomationSlugPage({
  params,
}: AIAutomationSlugPageProps) {
  const { slug } = await params;

  return <AIAutomationSubpage slug={slug} />;
}
