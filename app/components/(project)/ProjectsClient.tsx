"use client";

import { projects } from "@/contents/projects";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Fallback gradient palette aligned with global brand tokens
const DEFAULT_GRADIENTS = [
  "bg-gradient-to-br from-primary via-secondary-strong to-accent",
  "bg-gradient-to-br from-primary-hover via-primary to-secondary-strong",
  "bg-gradient-to-br from-secondary-strong via-primary to-accent",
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
      className="container max-w-7xl mx-auto py-16 px-4 bg-base"
    >
      {/* Header Section — immediately visible in SSR HTML for SEO & LCP */}
      <h1
        id="projects-portfolio-heading"
        className="pt-24 mb-4 text-center bg-gradient-to-r from-primary via-secondary-strong to-accent bg-clip-text text-transparent"
      >
        Verified Production Work
      </h1>

      <p className="text-muted mb-16 text-center max-w-2xl mx-auto">
        Explore live client websites, custom e-commerce stores, coaching institute portals, and full-stack web applications built as part of my{" "}
        <Link
          href="/service/web-development"
          className="text-primary hover:text-primary-hover hover:underline font-medium"
        >
          freelance web development services
        </Link>
        .
      </p>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {projects.map((project, index) => {
          const bgStyle =
            project.bgGradient ||
            DEFAULT_GRADIENTS[index % DEFAULT_GRADIENTS.length];
          const technologies = Array.isArray(project.technologies)
            ? project.technologies
            : [];

          return (
            <article
              key={project.slug || index}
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
                      <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-primary to-accent text-surface shadow-lg tracking-wider uppercase">
                        Flagship System
                      </span>
                    </div>
                  )}

                  {/* Inner Image Container */}
                  <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-surface/30 bg-surface">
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
                    <h2 className="text-2xl font-bold text-text transition-colors group-hover:text-primary">
                      {project.title}
                    </h2>
                    <p className="text-muted text-sm mt-2 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies List */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {technologies.slice(0, 5).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2.5 py-1 bg-secondary text-primary rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {technologies.length > 5 && (
                      <span className="px-2.5 py-1 bg-secondary/60 text-muted rounded-md text-xs font-medium">
                        +{technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Quick Link Actions (Using <button> instead of <a> to avoid nested anchor tags) */}
                  <div className="flex gap-6 border-t border-border pt-4 mt-2">
                    {project.githubLink && (
                      <button
                        type="button"
                        aria-label={`View source code for ${project.title} on GitHub`}
                        onClick={(e) =>
                          handleExternalClick(e, project.githubLink!)
                        }
                        className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-text transition-colors"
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
                        className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
