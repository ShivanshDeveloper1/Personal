import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAIAutomationService,
  type AIAutomationService,
} from "@/data/ai-automation/content";

export default function AIAutomationSubpage({ slug }: { slug: string }) {
  const service = getAIAutomationService(slug);

  if (!service) {
    notFound();
  }

  return <SubpageContent service={service} />;
}

function SubpageContent({ service }: { service: AIAutomationService }) {
  return (
    <main className="min-h-screen bg-white px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white md:px-6 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/services">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/services/ai-video-automation">AI Video Automation</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{service.name}</li>
          </ol>
        </nav>

        {service.isDummy && (
          <p className="mb-5 inline-flex rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-sm font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
            Dummy / planning content
          </p>
        )}

        <header>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
            AI Video Automation
          </p>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight md:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300">
            {service.hero || service.intro}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-500"
          >
            Discuss this workflow
          </Link>
        </header>

        {service.sections.map((section) => (
          <section key={section.heading} className="mt-14">
            <h2 className="text-3xl font-extrabold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {[
            ["Problems", service.problems],
            ["Solutions", service.solutions],
            ["Features", service.features],
            ["Benefits", service.benefits],
          ].map(([title, items]) => (
            <section key={String(title)} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
              <h2 className="text-xl font-bold">{title}</h2>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-300">
                {(items as string[] | undefined)?.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </section>
          ))}
        </div>

        {service.process && (
          <section className="mt-14">
            <h2 className="text-3xl font-extrabold">Workflow</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-4">
              {service.process.map((step, index) => (
                <li key={step} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="text-sm font-bold text-indigo-600">0{index + 1}</p>
                  <p className="mt-2 font-bold">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {service.faqs && (
          <section className="mt-14">
            <h2 className="text-3xl font-extrabold">Frequently asked questions</h2>
            <div className="mt-6 space-y-4">
              {service.faqs.map((faq) => (
                <article key={faq.question} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                  <h3 className="font-bold">{faq.question}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 rounded-2xl bg-slate-950 px-6 py-10 text-center text-white dark:bg-indigo-950">
          <h2 className="text-3xl font-extrabold">Plan a custom {service.name} workflow</h2>
          <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-slate-950">
            Start a conversation
          </Link>
        </section>
      </div>
    </main>
  );
}
