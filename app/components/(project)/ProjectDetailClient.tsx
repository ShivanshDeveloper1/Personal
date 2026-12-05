"use client";

import { ChevronLeft, Eye, SquareArrowOutUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { AnimatePresence, easeOut, motion } from "framer-motion";
import {
  Project,
  ProjectSocialMediaItem,
} from "@/types";

interface Props {
  project: Project;
}

export default function ProjectDetailClient({ project }: Props) {
  const [isHovered, setIsHovered] = useState(false);

  const projectCategories =
    project.categories && project.categories.length > 0
      ? project.categories.join(", ")
      : "Web Application";

  const projectYear =
    project.details && project.details[0]
      ? project.details[0]
      : "Production Work";

  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];

  const socialMediaItems =
    project.socialMedia?.items
      ?.map((item) => {
        try {
          const url = new URL(item.instagramUrl);
          if (
            url.protocol !== "https:" ||
            !["instagram.com", "www.instagram.com"].includes(url.hostname)
          ) {
            return null;
          }

          const match = url.pathname.match(
            /^\/(reel|reels|p)\/([A-Za-z0-9_-]+)\/?/
          );
          if (!match) return null;

          const route = match[1] === "reels" ? "reel" : match[1];
          return {
            ...item,
            embedUrl: `https://www.instagram.com/${route}/${match[2]}/embed/`,
            originalUrl: `https://www.instagram.com/${route}/${match[2]}/`,
          };
        } catch {
          return null;
        }
      })
      .filter(
        (
          item
        ): item is ProjectSocialMediaItem & {
          embedUrl: string;
          originalUrl: string;
        } => item !== null
      ) ?? [];

  return (
    <motion.article
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="max-w-6xl mx-auto flex flex-col space-y-12 px-6 pb-6 pt-28 md:pt-32 min-h-screen transition-colors duration-300 light:bg-stone-50 light:text-gray-900 dark:text-gray-100"
    >
      {/* Header Section */}
      <header className="flex flex-col space-y-6">
        <nav aria-label="Breadcrumb">
          <Link
            href="/projects"
            className="flex gap-2 items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-purple-300 transition-colors w-fit group"
          >
            <ChevronLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
              aria-hidden="true"
            />
            <span>Back to Projects</span>
          </Link>
        </nav>

        <h1 className="font-extrabold text-4xl md:text-5xl tracking-tight text-gray-900 dark:text-white">
          {project.title}
        </h1>

        <p className="text-gray-600 dark:text-zinc-400 leading-relaxed max-w-3xl text-lg">
          {project.description}
        </p>
      </header>

      {/* Metadata & Action Buttons */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex flex-col space-y-1">
            <span className="text-gray-400 dark:text-purple-400/70 uppercase tracking-wider text-xs font-semibold">
              Category
            </span>
            <span className="font-medium text-gray-800 dark:text-zinc-200">
              {projectCategories}
            </span>
          </div>

          <span
            className="text-gray-300 dark:text-purple-950 font-light text-2xl"
            aria-hidden="true"
          >
            /
          </span>

          <div className="flex flex-col space-y-1">
            <span className="text-gray-400 dark:text-purple-400/70 uppercase tracking-wider text-xs font-semibold">
              Core Stack
            </span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  className="text-sm font-medium text-gray-800 dark:text-zinc-200 bg-gray-100 dark:bg-gray-800/60 px-2 py-0.5 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <span
            className="text-gray-300 dark:text-purple-950 font-light text-2xl"
            aria-hidden="true"
          >
            /
          </span>

          <div className="flex flex-col space-y-1">
            <span className="text-gray-400 dark:text-purple-400/70 uppercase tracking-wider text-xs font-semibold">
              Timeline / Status
            </span>
            <span className="font-medium text-gray-800 dark:text-zinc-200">
              {projectYear}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 items-center w-full md:w-auto">
          {project.githubLink && (
            <Link
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title} on GitHub`}
              className="flex gap-2 items-center px-6 py-3 border border-gray-300 dark:border-zinc-700 rounded-full font-medium text-sm hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all text-center justify-center grow md:grow-0"
            >
              <span>Source Code</span>
            </Link>
          )}

          {project.demoLink && (
            <Link
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Launch live website for ${project.title}`}
              className="flex gap-3 bg-gray-900 dark:bg-zinc-900 items-center px-8 py-3 text-white rounded-full font-bold hover:bg-black dark:hover:bg-purple-900/40 dark:hover:text-purple-200 border border-transparent dark:border-purple-500/20 transition-all shadow-lg text-center justify-center grow md:grow-0"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span>Launch Live System</span>

              <div
                className="relative w-5 h-5 flex items-center justify-center overflow-hidden"
                aria-hidden="true"
              >
                <AnimatePresence mode="wait">
                  {isHovered ? (
                    <motion.div
                      key="arrow"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute"
                    >
                      <SquareArrowOutUpRight size={20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="eye"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute"
                    >
                      <Eye size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Main Image Banner */}
      <figure className="w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-purple-950/30 border border-transparent dark:border-purple-500/10 aspect-video relative max-h-[600px]">
        <Image
          src={project.image || "/projects/main.png"}
          alt={`${project.title} — ${projectCategories} Website Case Study by Shivansh Singh`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
          className="object-cover w-full h-full shadow-xl hover:scale-102 transition-transform duration-700 ease-out"
        />
      </figure>

      {/* Dynamic Deep-Dive Sections */}
      {project.sections && project.sections.length > 0 && (
        <section
          aria-label="Project Case Study Highlights"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6 border-t border-gray-100 dark:border-zinc-800"
        >
          {project.sections.map((section, idx) => (
            <div key={idx} className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {section.heading}
              </h2>
              <p className="text-gray-600 dark:text-zinc-400 leading-relaxed text-sm">
                {section.paragraph}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Optional faq */}
      {project.faqs && project.faqs.length > 0 && (
        <section
          aria-labelledby="project-faq-heading"
          className="space-y-4 pt-6 border-t border-gray-100 dark:border-zinc-800"
        >
          <h2
            id="project-faq-heading"
            className="text-xl font-bold text-gray-900 dark:text-white"
          >
            Frequently Asked Questions
          </h2>
          {project.faqs.map((faq, idx) => (
            <details
              key={idx}
              className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800"
            >
              <summary className="cursor-pointer font-semibold text-gray-900 dark:text-zinc-100">
                <h3 className="inline text-base font-semibold">
                  {faq.question}
                </h3>
              </summary>
              <p className="mt-3 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </section>
      )}

      {project.slug === "saharanpur-charitable-hospital" &&
        project.socialMedia &&
        socialMediaItems.length > 0 && (
          <section
            aria-labelledby="healthcare-social-media-heading"
            className="relative overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-950 via-slate-950 to-blue-950 px-5 py-10 text-white sm:px-8 md:px-10"
          >
            <header className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-blue-300">
                Social media case study
              </p>
              <h2
                id="healthcare-social-media-heading"
                className="bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-5xl"
              >
                {project.socialMedia.heading}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-blue-100/80 md:text-base">
                {project.socialMedia.description}
              </p>
            </header>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {socialMediaItems.map((item) => (
                <article
                  key={item.originalUrl}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                >
                  <div className="relative aspect-[9/16] overflow-hidden bg-slate-900">
                    <iframe
                      src={item.embedUrl}
                      title={`Instagram Reel: ${item.title}`}
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-blue-100/75">
                      {item.description}
                    </p>
                    <Link
                      href={item.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex text-sm font-semibold text-cyan-200 underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-100"
                    >
                      View on Instagram
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

      {/* Freelance CTA Section for Lead Generation */}
      <aside
        aria-label="Hire Web Developer Call to Action"
        className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-purple-900/20 via-zinc-900 to-black border border-purple-500/20 text-center space-y-4"
      >
        <h2 className="text-2xl font-bold text-white">
          {project.slug === "saharanpur-charitable-hospital"
            ? "Need a Website for Your Hospital?"
            : "Need a Custom Web Application for Your Business?"}
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto text-sm">
          {project.slug === "saharanpur-charitable-hospital" ? (
            <>
              Discuss hospital or clinic website development, doctor profile pages,
              appointment integrations, healthcare SEO and social media content with
              Shivansh. Explore{" "}
              <Link
                href="/service/web-development"
                className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
              >
                web development services
              </Link>
              {" "}or get in touch for a project-specific quote.
            </>
          ) : (
            <>
              Shivansh Singh helps businesses across India and in Saharanpur &amp;
              Dehradun build high-performance{" "}
              <Link
                href="/service/web-development"
                className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
              >
                Next.js, e-commerce, and MERN stack websites
              </Link>
              .
            </>
          )}
        </p>
        <div>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full text-sm transition-all shadow-lg"
          >
            {project.slug === "saharanpur-charitable-hospital"
              ? "Discuss Your Hospital Project"
              : "Hire Me for Your Project"}
          </Link>
        </div>
      </aside>
    </motion.article>
  );
}
