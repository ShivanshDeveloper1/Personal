import type { Metadata } from "next";
import Link from "next/link";
import AIVideoAutomationClient from "./(components)/AIVideoAutomationClient";
import { aiAutomationServices } from "@/data/ai-automation/content";
import { SITE_URL, safeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AI Video Automation Services & Agency | Custom Video Workflow Solutions",
  description:
    "Hire an AI video automation agency, AI video automation freelancer, AI video automation developer, or AI video automation specialist for custom AI video automation, video workflow automation services, and AI video editing automation services.",
  keywords: [
    "AI Video Automation Services",
    "AI Video Automation Agency",
    "AI Video Automation Freelancer",
    "AI Video Automation Developer",
    "AI Video Automation Specialist",
    "Custom AI Video Automation",
    "Video Workflow Automation Services",
    "AI Video Editing Automation Services",
  ],
  alternates: { canonical: `${SITE_URL}/services/ai-video-automation` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services/ai-video-automation`,
    title: "AI Video Automation Services & Agency",
    description:
      "Custom AI video automation, video workflow automation services, and AI video editing automation services for creators, agencies, and businesses.",
    siteName: "WebContractor - Shivansh Singh",
  },
};

const workflowSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Audit your current video production steps, source files, editing tools, output specs, and time bottlenecks to define clear automation goals.",
  },
  {
    step: "02",
    title: "Workflow Design",
    description:
      "Architect a clear, reliable video workflow automation blueprint covering inputs, media processing stages, templates, and final delivery formats.",
  },
  {
    step: "03",
    title: "Implementation",
    description:
      "Build and integrate your custom AI video automation and AI video editing automation services into a practical, repeatable system.",
  },
  {
    step: "04",
    title: "Review & Handoff",
    description:
      "Test real production runs, fine-tune outputs, and deliver clean handoff documentation so your team can operate and maintain the workflow smoothly.",
  },
];

const faqs = [
  {
    question: "How long does it take to build an automation?",
    answer:
      "It generally takes around 1 to 1.5 months, depending on the complexity of the project.",
  },
  {
    question: "How much can I earn using automation?",
    answer:
      "You can potentially generate up to ₹1.5 lakh per month using well-designed automation workflows, depending on your business model and implementation.",
  },
  {
    question: "Do you have experience building automation systems?",
    answer:
      "Yes, I have already built two automation systems for service-based businesses and have successfully implemented them.",
  },
  {
    question: "How much does automation cost?",
    answer:
      "You can get a custom automation solution for under ₹1 lakh, depending on your requirements and project complexity.",
  },
  {
    question: "How much money can automation save my business?",
    answer:
      "Automation can potentially save approximately ₹50,000–₹60,000 per month in operational costs, depending on your business.",
  },
  {
    question: "How much time can automation save?",
    answer:
      "Automation can save approximately 6–7 hours per day by reducing repetitive manual tasks.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services/ai-video-automation/#service`,
      name: "AI Video Automation Services",
      serviceType: "Custom AI Video Automation",
      description:
        "Custom AI video automation, video workflow automation services, and AI video editing automation services for creators, agencies, and businesses.",
      url: `${SITE_URL}/services/ai-video-automation`,
      provider: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Shivansh Singh",
        url: SITE_URL,
      },
      areaServed: { "@type": "Place", name: "Worldwide" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Video Automation",
          item: `${SITE_URL}/services/ai-video-automation`,
        },
      ],
    },
  ],
};

export default function AIVideoAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <main className="min-h-screen bg-white px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white md:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">AI Video Automation</li>
            </ol>
          </nav>

          <section className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between lg:gap-16">
            <div className="max-w-2xl text-center lg:text-left">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
                AI Video Automation Agency
              </p>
              <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                AI Video Automation Services for Scalable Production
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 dark:text-slate-300 md:text-lg">
                Partner with an experienced AI video automation freelancer, AI video automation developer, and AI video automation specialist to build custom AI video automation, video workflow automation services, and AI video editing automation services that reduce manual work and lower operating costs.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500">
                  Discuss your automation
                </Link>
                <a href="mailto:shivanshsingh4539@gmail.com" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-6 py-3 font-bold dark:border-slate-700">
                  Email the developer
                </a>
              </div>
            </div>
            <AIVideoAutomationClient />
          </section>

          <section className="mt-20 border-t border-slate-200 pt-12 dark:border-slate-800">
            <h2 className="text-3xl font-extrabold">Custom AI video automation built for measurable business value</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
              Instead of forcing your team into rigid templates, this AI video automation agency designs custom AI video automation around your exact editing stack, brand assets, and publishing goals. Businesses can potentially save approximately ₹50,000–₹60,000 per month in operational costs and save approximately 6–7 hours per day on repetitive tasks, while unlocking potential revenue growth of up to ₹1.5 lakh per month depending on business model and execution.
            </p>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-extrabold">AI video automation services</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
              Practical video workflow automation services and AI video editing automation services tailored for content teams, agencies, and service-based businesses.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {aiAutomationServices
                .filter((service) => service.status !== "coming-soon")
                .map((service) => (
                  <Link
                    key={service.slug}
                    href={
                      service.status === "available"
                        ? "/services/ai-video-automation/capcut-automation"
                        : `/services/ai-video-automation/${service.slug}`
                    }
                    className="rounded-2xl border border-slate-200 p-6 transition-colors hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30"
                  >
                    <h3 className="mt-2 text-lg font-bold">{service.cardTitle}</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                      {service.cardDescription}
                    </p>
                    <p className="mt-4 font-bold text-indigo-600 dark:text-indigo-400">View service</p>
                  </Link>
                ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-extrabold">Workflow Development Process</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
              A structured four-stage build process led by an AI video automation specialist so your system moves cleanly from planning to daily production.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {workflowSteps.map(({ step, title, description }) => (
                <div key={step} className="rounded-2xl bg-slate-50 p-6 dark:bg-slate-900">
                  <p className="text-sm font-bold text-indigo-600">{step}</p>
                  <h3 className="mt-3 text-lg font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-extrabold">Frequently Asked Questions</h2>
            <div className="mt-6 space-y-4">
              {faqs.map(({ question, answer }) => (
                <article key={question} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                  <h3 className="font-bold">{question}</h3>
                  <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{answer}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20 rounded-2xl bg-slate-950 px-6 py-10 text-center text-white dark:bg-indigo-950 md:px-10">
            <h2 className="text-3xl font-extrabold">Launch your custom AI video automation</h2>
            <p className="mt-4 text-slate-300">
              Get a tailored solution—often achievable for under ₹1 lakh depending on scope—designed to save hours every day and streamline your video operations.
            </p>
            <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-slate-950">
              Start a conversation
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}