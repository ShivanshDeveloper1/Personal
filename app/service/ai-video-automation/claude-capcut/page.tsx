import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAIAutomationService,
  type AIAutomationService,
} from "@/data/AI Automation/content";
import { SITE_URL, safeJsonLd } from "@/lib/site";
import AIAutomationDetailClient from "../components/AIAutomationDetailClient";

const service = getAIAutomationService("claude-capcut");

if (!service) {
  notFound();
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${service.metadataTitle} | Shivansh Singh`,
  description: service.metadataDescription,
  alternates: {
    canonical: `${SITE_URL}/service/ai-video-automation/${service.slug}`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/service/ai-video-automation/${service.slug}`,
    title: `${service.metadataTitle} | Shivansh Singh`,
    description: service.metadataDescription,
    siteName: "WebContractor - Shivansh Singh",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${service.metadataTitle} | Shivansh Singh`,
    description: service.metadataDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

function getJsonLd(service: AIAutomationService) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/service/ai-video-automation/${service.slug}/#service`,
        name: service.name,
        serviceType: "AI Video Automation Development",
        description: service.metadataDescription,
        url: `${SITE_URL}/service/ai-video-automation/${service.slug}`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `${SITE_URL}/service/ai-video-automation/${service.slug}`,
          },
        ],
      },
    ],
  };
}

export default function ClaudeCapCutPage() {
  if (!service) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(getJsonLd(service)) }}
      />
      <main className="min-h-screen bg-white px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white md:px-6 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/service/ai-video-automation"
                  className="hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  AI Video Automation
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{service.name}</li>
            </ol>
          </nav>

          <AIAutomationDetailClient>
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
              <header>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
                  Claude + CapCut Development
                </p>
                <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight md:text-5xl">
                  {service.h1}
                </h1>
                <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300">
                  {service.intro}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {service.ctas.map((cta) =>
                    cta.href.startsWith("mailto:") ? (
                      <a
                        key={cta.label}
                        href={cta.href}
                        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-6 py-3 font-bold text-slate-900 transition-colors hover:border-indigo-400 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:text-white dark:focus-visible:ring-offset-slate-950"
                      >
                        {cta.label}
                      </a>
                    ) : (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 font-bold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                      >
                        {cta.label}
                      </Link>
                    ),
                  )}
                </div>
              </header>

              {service.videoUrl && (
                <div className="mx-auto aspect-[9/16] w-full max-w-[440px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg dark:border-slate-800">
                  <video
                    src={service.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    aria-label="Claude + CapCut automation demonstration"
                  >
                    Your browser does not support HTML video.
                  </video>
                </div>
              )}
            </div>
          </AIAutomationDetailClient>

          <div className="mt-16 space-y-12">
            {service.sections.map((section) => (
              <section
                key={section.heading}
                aria-labelledby={section.heading.replaceAll(" ", "-").toLowerCase()}
              >
                <h2
                  id={section.heading.replaceAll(" ", "-").toLowerCase()}
                  className="text-3xl font-extrabold"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-300"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="mt-5 grid gap-3 md:grid-cols-2">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-slate-200 px-5 py-4 leading-7 text-slate-700 dark:border-slate-800 dark:text-slate-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-20 rounded-2xl bg-slate-950 px-6 py-10 text-center text-white dark:bg-indigo-950 md:px-10">
            <h2 className="text-3xl font-extrabold">Need a Claude + CapCut automation workflow?</h2>
            <p className="mt-4 text-slate-300">
              Share the CapCut Desktop project requirements, current editing steps, and desired output.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-slate-950 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Discuss your workflow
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
