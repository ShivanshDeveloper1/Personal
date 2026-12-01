"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export default function AIVideoAutomationClient() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      initial={reduceMotion ? false : { opacity: 0, x: 64 }}
      animate={{ opacity: 1, x: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full lg:w-[440px] rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      aria-label="Project contact and personal image"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
        <Image
          src="/Personal_Image.jpeg"
          alt="Shivansh Singh, AI video automation developer"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 440px"
          className="object-cover object-top"
        />
      </div>

      <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
          Project inquiries
        </p>
        <a
          href="mailto:shivanshsingh4539@gmail.com"
          className="mt-2 block min-h-11 break-words text-base font-bold text-slate-900 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:text-white dark:hover:text-indigo-400 dark:focus-visible:ring-offset-slate-900"
        >
          shivanshsingh4539@gmail.com
        </a>
        <Link
          href="/contact"
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          Discuss a project
        </Link>
      </div>
    </motion.aside>
  );
}
