"use client";

import { projects } from "@/contents/projects";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/utils/animations";

// Fallback gradient palette for dynamic card backgrounds
const DEFAULT_GRADIENTS = [
  "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500",
  "bg-gradient-to-br from-blue-600 via-teal-500 to-emerald-400",
  "bg-gradient-to-br from-rose-500 via-orange-500 to-amber-400",
  "bg-gradient-to-br from-violet-600 via-purple-500 to-indigo-600",
  "bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700",
];

export default function ProjectsClient() {
  const handleExternalClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    url: string
  ) => {
    e.preventDefault(); // Prevents <Link> navigation
    e.stopPropagation(); // Stops event bubbling to the outer <Link>
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-labelledby="projects-portfolio-heading"
      className="container max-w-7xl mx-auto py-16 px-4"
    >
      {/* Header Section */}
      <motion.h1
        id="projects-portfolio-heading"
        className="text-4xl pt-24 md:text-5xl font-extrabold mb-4 text-center bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent font-jakarta"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Verified Production Work
      </motion.h1>

      <motion.p
        className="text-lg text-gray-500 dark:text-gray-400 mb-16 text-center max-w-2xl mx-auto leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Explore live client websites, custom e-commerce stores, coaching institute portals, and full-stack web applications built as part of my{" "}
        <Link
          href="/service/web-development"
          className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
        >
          freelance web development services
        </Link>
        .
      </motion.p>

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {projects.map((project, index) => {
          const bgStyle =
            project.bgGradient ||
            DEFAULT_GRADIENTS[index % DEFAULT_GRADIENTS.length];
          const technologies = Array.isArray(project.technologies)
            ? project.technologies
            : [];

          return (
            <motion.article
              key={project.slug || index}
              variants={fadeInUp}
              className="group flex flex-col"
            >
              {/* Outer Card wrapped in Next.js Link */}
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`${project.title} — View Web Development Case Study`}
                className="flex flex-col h-full cursor-pointer"
              >
                {/* Premium Image Frame with Gradient */}
                <div
                  className={`relative aspect-[16/10] xl:aspect-[16/9] w-full rounded-3xl overflow-hidden ${bgStyle} p-4 sm:p-6 flex items-center justify-center transition-all duration-300 group-hover:scale-[1.015] shadow-lg`}
                >
                  {/* Flagship Indicator Pin */}
                  {project.flagship && (
                    <div className="absolute top-6 left-6 z-20">
                      <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-pink-500/30 tracking-wider uppercase">
                        🚀 Flagship System
                      </span>
                    </div>
                  )}

                  {/* Inner Image Container */}
                  <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white dark:bg-gray-900">
                    <Image
                      src={project.image || "/projects/main.png"}
                      alt={`${project.title} — ${project.categories?.join(", ") || "Web Development"} Case Study by Shivansh Singh`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      priority={index < 2}
                    />
                  </div>
                </div>

                {/* Data Context Area Below Image */}
                <div className="mt-6 flex flex-col space-y-3 px-1 flex-grow justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors group-hover:text-indigo-500">
                      {project.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies List */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {technologies.slice(0, 5).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {technologies.length > 5 && (
                      <span className="px-2.5 py-1 bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 rounded-md text-xs font-medium">
                        +{technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Quick Link Actions (Using <button> instead of <a> to avoid nested anchor tags) */}
                  <div className="flex gap-6 border-t border-gray-100 dark:border-gray-800 pt-4 mt-2">
                    {project.githubLink && (
                      <button
                        type="button"
                        aria-label={`View source code for ${project.title} on GitHub`}
                        onClick={(e) =>
                          handleExternalClick(e, project.githubLink!)
                        }
                        className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-black dark:hover:text-white transition-colors"
                      >
                        <FaGithub className="h-4 w-4" aria-hidden="true" />
                        <span>Source Code</span>
                      </button>
                    )}

                    {project.demoLink && (
                      <button
                        type="button"
                        aria-label={`Launch live website for ${project.title}`}
                        onClick={(e) =>
                          handleExternalClick(e, project.demoLink)
                        }
                        className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                      >
                        <span>Launch Live</span>
                        <FaExternalLinkAlt
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
