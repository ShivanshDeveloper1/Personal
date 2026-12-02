import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Services",
  description: "AI video automation and related professional services.",
  alternates: { canonical: `${SITE_URL}/services` },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white md:px-6 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500 dark:text-slate-400">
          <ol className="flex items-center gap-2">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Services</li>
          </ol>
        </nav>
        <h1 className="text-4xl font-extrabold md:text-5xl">Professional Services</h1>
        <Link
          href="/services/ai-video-automation"
          className="mt-8 block rounded-2xl border border-slate-200 p-6 hover:border-indigo-400 dark:border-slate-800"
        >
          <h2 className="text-2xl font-bold">AI Video Automation</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Custom AI-assisted video production and editing workflows.
          </p>
        </Link>
      </div>
    </main>
  );
}
