import type { Metadata } from "next";
import Link from "next/link";
import AIVideoAutomationClient from "./components/AIVideoAutomationClient";
import { SITE_URL, safeJsonLd } from "@/lib/site";
import { aiAutomationServices } from "@/data/AI Automation/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AI Video Automation Developer | Custom Video Workflows",
  description:
    "Hire an AI video automation developer to build custom workflows for video generation, editing, captions, motion graphics, dashboards, and content production.",
  alternates: {
    canonical: `${SITE_URL}/service/ai-video-automation`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/service/ai-video-automation`,
    title: "AI Video Automation Developer | Custom Video Workflows",
    description:
      "Custom AI-powered video automation workflows for content generation, editing, captions, motion graphics, and production systems.",
    siteName: "WebContractor - Shivansh Singh",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/images/ai-video-automation-placeholder.svg`,
        width: 960,
        height: 720,
        alt: "AI video automation workflow placeholder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Video Automation Developer | Custom Video Workflows",
    description:
      "Custom AI-powered video automation workflows for generation, editing, captions, motion graphics, and production.",
    images: [`${SITE_URL}/images/ai-video-automation-placeholder.svg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/service/ai-video-automation/#service`,
      name: "AI Video Automation Development",
      serviceType: "Custom AI Video Automation Development",
      description:
        "Custom development of AI-assisted video automation workflows, including content generation, editing automation, subtitles, motion graphics, and production dashboards.",
      url: `${SITE_URL}/service/ai-video-automation`,
      provider: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Shivansh Singh",
        url: SITE_URL,
      },
      areaServed: {
        "@type": "Place",
        name: "Worldwide",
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
          name: "AI Video Automation",
          item: `${SITE_URL}/service/ai-video-automation`,
        },
      ],
    },
  ],
};

const capabilities = [
  {
    title: "Captions and Subtitles",
    description: "AI-assisted caption and subtitle generation for automated video content workflows.",
  },
  {
    title: "Automated Motion Graphics",
    description: "Workflow-driven motion graphics and repeatable visual assets.",
  },
  {
    title: "AI Content Generation",
    description: "Systems that coordinate AI-generated inputs for a structured video production pipeline.",
  },
  {
    title: "Custom Workflow Dashboards",
    description: "Admin interfaces for managing inputs, job status, approvals, and automated video outputs.",
  },
];

export default function AIVideoAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <main className="min-h-screen bg-white px-4 py-12 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white md:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">AI Video Automation</li>
            </ol>
          </nav>

          <section className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between lg:gap-16">
            <div className="max-w-2xl text-center lg:text-left">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
                AI Video Automation Development
              </p>
              <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                AI Video Automation Developer for Custom Content Workflows
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 dark:text-slate-300 md:text-lg">
                I build custom AI-assisted systems that connect video generation, editing, captions, motion graphics, and production workflow tools into a practical pipeline.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                >
                  Discuss a workflow
                </Link>
                <a
                  href="mailto:shivanshsingh4539@gmail.com"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-6 py-3 font-bold text-slate-900 transition-colors hover:border-indigo-400 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:text-white dark:hover:text-indigo-400 dark:focus-visible:ring-offset-slate-950"
                >
                  Email the developer
                </a>
              </div>
            </div>

            <AIVideoAutomationClient />
          </section>

          <section className="mt-20 border-t border-slate-200 pt-12 dark:border-slate-800" aria-labelledby="positioning-heading">
            <h2 id="positioning-heading" className="text-3xl font-extrabold">
              Custom development, not a generic video product
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
              This service focuses on building workflows around a client&apos;s inputs, tools, templates, review process, and content requirements. The implementation is designed for the specific production pipeline rather than a one-size-fits-all generator.
            </p>
          </section>

          <section className="mt-16" aria-labelledby="capabilities-heading">
            <h2 id="capabilities-heading" className="text-3xl font-extrabold">
              AI video workflow capabilities
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {aiAutomationServices.map((automationService) =>
                automationService.status === "available" ? (
                  <Link
                    key={automationService.slug}
                    href={`/service/ai-video-automation/${automationService.slug}`}
                    className="rounded-2xl border border-slate-200 p-6 transition-colors hover:border-indigo-400 hover:bg-indigo-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-slate-800 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30 dark:focus-visible:ring-offset-slate-950"
                  >
                    <h3 className="text-lg font-bold">{automationService.cardTitle}</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                      {automationService.cardDescription}
                    </p>
                    <p className="mt-4 font-bold text-indigo-600 dark:text-indigo-400">
                      View service
                    </p>
                  </Link>
                ) : (
                  <article
                    key={automationService.slug}
                    className="rounded-2xl border border-dashed border-slate-300 p-6 dark:border-slate-700"
                  >
                    <p className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      Coming soon
                    </p>
                    <h3 className="mt-2 text-lg font-bold">{automationService.cardTitle}</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                      {automationService.cardDescription}
                    </p>
                  </article>
                ),
              )}
              {capabilities.map((capability) => (
                <article
                  key={capability.title}
                  className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800"
                >
                  <h3 className="text-lg font-bold">{capability.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                    {capability.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16" aria-labelledby="process-heading">
            <h2 id="process-heading" className="text-3xl font-extrabold">
              Development process
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Discovery", "Define the input sources, output formats, tools, and review requirements."],
                ["02", "Workflow Design", "Map the production pipeline and identify automation boundaries."],
                ["03", "Implementation", "Build and integrate the required generation, editing, and admin components."],
                ["04", "Review and Handoff", "Test the workflow and document how it should be operated and maintained."],
              ].map(([step, title, description]) => (
                <div key={step} className="rounded-2xl bg-slate-50 p-6 dark:bg-slate-900">
                  <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{step}</p>
                  <h3 className="mt-3 text-lg font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16" aria-labelledby="examples-heading">
            <h2 id="examples-heading" className="text-3xl font-extrabold">
              Workflow examples
            </h2>
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
              <p className="font-bold">Examples will be added here</p>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
                Screen recordings, screenshots, architecture diagrams, repository links, before-and-after comparisons, and measured results can be placed here once they are ready to publish.
              </p>
            </div>
          </section>

          <section className="mt-16" aria-labelledby="limitations-heading">
            <h2 id="limitations-heading" className="text-3xl font-extrabold">
              Limitations and review
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
              Known constraints, supported platforms, quality-review requirements, and human approval points will be documented for each workflow. A specific limitation statement should not be generalized until the implementation details are confirmed.
            </p>
          </section>

          <section className="mt-16" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-3xl font-extrabold">
              Frequently asked questions
            </h2>
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
              <p className="font-bold">FAQ content placeholder</p>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
                Add genuine project questions and answers after the capabilities and delivery process are finalized.
              </p>
            </div>
          </section>

          <section className="mt-20 rounded-2xl bg-slate-950 px-6 py-10 text-center text-white dark:bg-indigo-950 md:px-10">
            <h2 className="text-3xl font-extrabold">Plan a custom AI video workflow</h2>
            <p className="mt-4 text-slate-300">
              Share the current production process and the desired automation outcome.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-slate-950 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Start a conversation
              </Link>
              <a
                href="mailto:shivanshsingh4539@gmail.com"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-600 px-6 py-3 font-bold text-white transition-colors hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                shivanshsingh4539@gmail.com
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
