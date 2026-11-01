"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaLink } from "react-icons/fa";
import { Sparkles, BookOpen, ListOrdered, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

function slugifyHeading(text: string, fallbackKey: string | number): string {
  const clean = text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return clean || `heading-${fallbackKey}`;
}

// --- HELPER: Handles Links [Text](URL) AND Bold **Text** ---
const formatText = (text: string) => {
  if (!text) return "";

  // 1. Clean HTML bold tags (legacy support)
  const cleanText = text
    .replace(/<strong>/g, "**")
    .replace(/<\/strong>/g, "**")
    .replace(/<b>/g, "**")
    .replace(/<\/b>/g, "**");

  // 2. Split by Markdown Links: [Title](URL)
  const parts = cleanText.split(/(\[.*?\]\(.*?\))/g);

  return parts.map((part, index) => {
    // A. Check if this part is a LINK
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      const linkText = linkMatch[1];
      const linkUrl = linkMatch[2];
      const isInternal =
        linkUrl.startsWith("/") || linkUrl.includes("webcontractor.in");

      if (isInternal) {
        return (
          <Link
            key={index}
            href={linkUrl}
            className="text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 underline underline-offset-4 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
          >
            {linkText}
          </Link>
        );
      }

      return (
        <a
          key={index}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 underline underline-offset-4 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
        >
          {linkText}
        </a>
      );
    }

    // B. If not a link, process for BOLD (**text**)
    const boldParts = part.split(/(\*\*.*?\*\*)/g);
    return (
      <span key={index}>
        {boldParts.map((subPart, j) => {
          if (subPart.startsWith("**") && subPart.endsWith("**")) {
            return (
              <strong
                key={j}
                className="text-cyan-700 dark:text-cyan-400 font-bold"
              >
                {subPart.slice(2, -2)}
              </strong>
            );
          }
          return subPart;
        })}
      </span>
    );
  });
};

type Card = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishDate: string;
  readTimeMinutes: number;
  image: string;
  imageAlt: string;
};

type RelatedData = { pillar: Card | null; cluster: Card[]; more: Card[] };

// --- GLOBAL DECLARATION FOR INSTAGRAM ---
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const MiniCard = ({ card, badge }: { card: Card; badge?: string }) => (
  <Link
    href={`/blogs/${card.slug}`}
    className="group flex gap-3 items-start p-2.5 -mx-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/60 transition"
  >
    <div className="relative w-20 h-16 shrink-0 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900">
      <Image
        src={card.image}
        alt={card.imageAlt || card.title}
        fill
        sizes="80px"
        className="object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div className="min-w-0 flex-1">
      {badge && (
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 block mb-0.5">
          {badge}
        </span>
      )}
      <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white leading-snug group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
        {card.title}
      </p>
      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
        {card.readTimeMinutes} min read
      </p>
    </div>
  </Link>
);

const BigCard = ({ card }: { card: Card }) => (
  <Link
    href={`/blogs/${card.slug}`}
    className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-br dark:from-[#111827] dark:to-[#0d1321] border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    <div className="relative w-full aspect-video bg-gray-100 dark:bg-gray-900">
      <Image
        src={card.image}
        alt={card.imageAlt || card.title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
    <div className="p-5 flex flex-col gap-2 flex-1">
      {card.category && (
        <span className="self-start bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-400 px-3 py-0.5 rounded-full text-xs font-semibold">
          {card.category}
        </span>
      )}
      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
        {card.title}
      </h3>
      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
        {card.summary}
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-500 mt-auto pt-2">
        {card.publishDate} &bull; {card.readTimeMinutes} min read
      </p>
    </div>
  </Link>
);

export default function BlogClientWrapper({
  metadata,
  body,
  related,
}: {
  metadata: any;
  body: any[];
  related: RelatedData;
}) {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const isPillar = metadata.contentType === "pillar";
  const isSupporting = metadata.contentType === "supporting";

  const handleCopyLink = async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  useEffect(() => {
    setCurrentUrl(window.location.href);

    const hasInstagramEmbed = document.querySelector(".instagram-media");
    if (hasInstagramEmbed) {
      if (typeof window !== "undefined" && !window.instgrm) {
        const script = document.createElement("script");
        script.src = "//www.instagram.com/embed.js";
        script.async = true;
        document.body.appendChild(script);
      } else if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    }
  }, [body]);

  // Extract all H2 and H3 headings for the Table of Contents
  const headings = useMemo(() => {
    const list: { id: string; text: string; level: number }[] = [];
    body.forEach((block, index) => {
      if (block.type === "heading") {
        const text = String(block.content || block.text || "").trim();
        if (text) {
          list.push({
            id: slugifyHeading(text, index),
            text,
            level: block.level && block.level > 1 ? block.level : 2,
          });
        }
      } else if (block.type === "section" && block.heading) {
        const text = String(block.heading).trim();
        list.push({
          id: slugifyHeading(text, index),
          text,
          level: 2,
        });
        if (Array.isArray(block.content)) {
          block.content.forEach((inner: any, i: number) => {
            if (inner.type === "heading") {
              const innerText = String(inner.content || inner.text || "").trim();
              if (innerText) {
                list.push({
                  id: slugifyHeading(innerText, `${index}-${i}`),
                  text: innerText,
                  level: inner.level || 3,
                });
              }
            }
          });
        }
      }
    });
    return list;
  }, [body]);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
    }),
  };

  const renderBlock = (block: any, index: any) => {
    if (block.type === "heading") {
      const level = block.level && block.level > 1 ? block.level : 2;
      const Tag = `h${level}` as keyof JSX.IntrinsicElements;
      const rawText = String(block.content || block.text || "").trim();
      const id = slugifyHeading(rawText, index);

      return (
        <Tag
          id={id}
          key={index}
          className="scroll-mt-28 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 mt-10 mb-4 tracking-tight"
        >
          {formatText(rawText)}
        </Tag>
      );
    }

    if (block.type === "paragraph") {
      return (
        <p
          key={index}
          className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-5"
        >
          {formatText(block.content || block.text)}
        </p>
      );
    }

    if (block.type === "pdf") {
      return (
        <div key={index} className="my-6">
          <a
            href={block.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white dark:bg-cyan-500 dark:text-black font-bold rounded-xl hover:bg-cyan-700 dark:hover:bg-cyan-400 transition shadow-md"
          >
            📄 {block.title || "Download Document"}
          </a>
        </div>
      );
    }

    if (block.type === "list") {
      return (
        <ul
          key={index}
          className="list-disc list-inside space-y-2.5 pl-4 bg-gray-50 dark:bg-gray-900/40 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 mb-6"
        >
          {block.items.map((item: string, i: number) => (
            <li
              key={i}
              className="text-gray-700 dark:text-gray-300 leading-relaxed text-base"
            >
              {formatText(item)}
            </li>
          ))}
        </ul>
      );
    }

    // --- INSTAGRAM BLOCK ---
    if (block.type === "instagram" || block.type === "Instagram") {
      return (
        <div key={index} className="my-8 flex justify-center w-full">
          <div className="w-full max-w-[540px]">
            <blockquote
              className="instagram-media"
              data-instgrm-captioned
              data-instgrm-permalink={`https://www.instagram.com/p/${block.videoId}/`}
              data-instgrm-version="14"
              style={{
                background: "#FFF",
                border: "0",
                borderRadius: "12px",
                boxShadow:
                  "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                margin: "1px",
                width: "100%",
              }}
            >
              <a
                href={`https://www.instagram.com/p/${block.videoId}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Post on Instagram
              </a>
            </blockquote>
          </div>
        </div>
      );
    }

    // --- YOUTUBE BLOCK ---
    if (block.type === "youtube" || block.type === "Youtube") {
      return (
        <div key={index} className="my-8 flex justify-center w-full">
          <div className="relative w-full max-w-3xl aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${block.videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            />
          </div>
        </div>
      );
    }

    // --- HTML / EMBED BLOCK ---
    if (block.type === "html" || block.type === "embed") {
      return (
        <div
          key={index}
          className="my-8 flex justify-center w-full"
          dangerouslySetInnerHTML={{ __html: block.content }}
        />
      );
    }

    return null;
  };

  const imageUrl = metadata?.featuredImage?.url;
  const isValidUrl =
    imageUrl &&
    (imageUrl.startsWith("http") ||
      imageUrl.startsWith("/") ||
      imageUrl.startsWith("."));

  return (
    <main className="min-h-screen bg-white dark:bg-[#030712] text-gray-900 dark:text-white pt-24 pb-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Visual Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
        >
          <Link
            href="/"
            className="hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
          >
            Home
          </Link>
          <ChevronRight size={12} aria-hidden="true" />
          <Link
            href="/blogs"
            className="hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
          >
            Blog
          </Link>
          {isSupporting && related.pillar && (
            <>
              <ChevronRight size={12} aria-hidden="true" />
              <Link
                href={`/blogs/${related.pillar.slug}`}
                className="hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors max-w-[200px] truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1"
              >
                {related.pillar.title}
              </Link>
            </>
          )}
          <ChevronRight size={12} aria-hidden="true" />
          <span
            className="text-gray-900 dark:text-gray-200 font-semibold max-w-[260px] truncate px-1"
            aria-current="page"
          >
            {metadata.title}
          </span>
        </nav>

        {/* Article Hero */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col items-center text-center gap-3.5 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {isPillar ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                <BookOpen size={12} /> Complete Topic Hub
              </span>
            ) : (
              <span className="bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-400 px-3.5 py-1 rounded-full text-xs font-semibold border border-cyan-200 dark:border-cyan-500/30">
                {metadata.category}
              </span>
            )}
          </div>

          <motion.h1
            variants={fadeUp}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-400 tracking-tight leading-tight"
          >
            {metadata.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-medium"
          >
            By {metadata.author?.name || "Shivansh Singh"} &bull; {metadata.publishDate} &bull;{" "}
            {metadata.readTimeMinutes} min read
          </motion.p>

          {/* Featured Image */}
          <motion.div
            variants={fadeUp}
            className="w-full max-w-5xl my-8 md:my-10"
          >
            {isValidUrl ? (
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-xl">
                <Image
                  src={imageUrl}
                  alt={metadata.featuredImage?.altText || metadata.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center border border-gray-200 dark:border-gray-700">
                <p className="text-gray-400 dark:text-gray-500 font-medium">
                  No Image Available
                </p>
              </div>
            )}
          </motion.div>

          {/* TL;DR Executive Summary Box (AEO / AI Citation Ready) */}
          {(metadata.tldr || isPillar) && (
            <motion.div
              variants={fadeUp}
              className="w-full text-left p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-cyan-50/90 via-sky-50/50 to-purple-50/90 dark:from-cyan-950/20 dark:via-gray-900/40 dark:to-purple-950/20 border border-cyan-200 dark:border-cyan-500/30 shadow-sm mb-6"
            >
              <div className="flex items-center gap-2 mb-2 text-cyan-700 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider">
                <Sparkles size={15} />
                Executive Summary (TL;DR)
              </div>
              <p className="text-gray-800 dark:text-gray-200 text-sm sm:text-base leading-relaxed">
                {metadata.tldr || metadata.summary}
              </p>
            </motion.div>
          )}

          {/* Early Bottom-Up Pillar Banner (For Cluster Articles) */}
          {isSupporting && related.pillar && (
            <motion.div
              variants={fadeUp}
              className="w-full text-left p-4 sm:p-5 rounded-2xl bg-purple-50/90 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-500/30 flex items-start gap-3 shadow-sm mb-4"
            >
              <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 shrink-0">
                <BookOpen size={18} />
              </div>
              <div className="text-xs sm:text-sm">
                <span className="font-semibold text-purple-900 dark:text-purple-300">
                  Part of our Master Guide:{" "}
                </span>
                <Link
                  href={`/blogs/${related.pillar.slug}`}
                  className="font-bold text-purple-700 dark:text-purple-400 underline underline-offset-4 hover:text-purple-900 dark:hover:text-purple-300"
                >
                  {related.pillar.title}
                </Link>
                <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">
                  Read the complete hub for comprehensive pricing breakdowns, tech stacks, and industry ROI.
                </p>
              </div>
            </motion.div>
          )}
        </motion.section>

        {/* Two-Column Article & Sidebar */}
        <section className="w-full flex flex-col lg:flex-row gap-12 lg:gap-16 mt-6">
          {/* Main Article Body */}
          <motion.article
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="w-full lg:w-2/3 flex flex-col gap-2 min-w-0"
          >
            {body.map((block, index) => {
              if (block.type === "section") {
                const sectionHeading = String(block.heading || "").trim();
                const id = slugifyHeading(sectionHeading, index);
                return (
                  <div key={index} className="mb-8">
                    {sectionHeading && (
                      <h2
                        id={id}
                        className="scroll-mt-28 text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 mt-10 mb-4 tracking-tight"
                      >
                        {formatText(sectionHeading)}
                      </h2>
                    )}
                    {block.content &&
                      block.content.map((innerBlock: any, i: number) =>
                        renderBlock(innerBlock, `${index}-${i}`)
                      )}
                  </div>
                );
              }
              return renderBlock(block, index);
            })}

            {/* Pillar "Chapters in This Guide" Section (Only on Pillar Pages) */}
            {isPillar && related.cluster.length > 0 && (
              <section className="mt-14 pt-10 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="text-purple-600 dark:text-purple-400" size={22} />
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                    Chapters in This Topic Hub
                  </h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                  Deep-dive into each specialized facet covered in this complete guide series:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.cluster.map((c) => (
                    <BigCard key={c.slug} card={c} />
                  ))}
                </div>
              </section>
            )}
          </motion.article>

          {/* Sticky Sidebar */}
          <motion.aside
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="w-full lg:w-1/3 shrink-0"
          >
            <div className="sticky top-24 space-y-6">
              {/* TABLE OF CONTENTS */}
              {headings.length > 1 && (
                <div className="p-6 rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#111827] dark:to-[#0d1321] border border-gray-200 dark:border-gray-800 shadow-md">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                    <ListOrdered size={15} className="text-cyan-600 dark:text-cyan-400" />
                    Table of Contents
                  </div>
                  <nav
                    className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1 text-xs"
                    aria-label="Table of contents"
                  >
                    {headings.map((h, i) => (
                      <a
                        key={i}
                        href={`#${h.id}`}
                        className={`block py-1 transition-colors hover:text-cyan-700 dark:hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1 line-clamp-1 ${
                          h.level > 2
                            ? "pl-3 text-gray-600 dark:text-gray-400"
                            : "font-semibold text-gray-800 dark:text-gray-200"
                        }`}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* PILLAR & CLUSTER NAVIGATION CARD */}
              {(related.pillar || related.cluster.length > 0) && (
                <div className="p-6 rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#111827] dark:to-[#0d1321] border border-gray-200 dark:border-gray-800 shadow-md">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                    {related.pillar ? "Parent Guide & Siblings" : "Explore Related Spokes"}
                  </h3>

                  <div className="space-y-2.5">
                    {/* Up link to Pillar */}
                    {related.pillar && (
                      <MiniCard card={related.pillar} badge="Master Guide" />
                    )}

                    {/* Sibling or child links */}
                    {related.cluster.slice(0, 5).map((c) => (
                      <MiniCard key={c.slug} card={c} />
                    ))}
                  </div>
                </div>
              )}

              {/* WEBSITE PROMO CARD */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-50 to-purple-50 dark:from-cyan-900/20 dark:to-purple-900/20 border border-cyan-200 dark:border-cyan-500/30 shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block mb-1">
                  Hire WebContractor
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Need a Custom Website?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed mb-4">
                  High-performance Next.js architectures, custom e-commerce, and healthcare portals tailored for your business ROI.
                </p>
                <Link
                  href="/contact"
                  className="block w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold transition shadow-sm text-xs uppercase tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
                >
                  Get a Free Quote →
                </Link>
              </div>

              {/* SHARE CARD */}
              <div className="p-5 rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#111827] dark:to-[#0d1321] border border-gray-200 dark:border-gray-800 shadow-md">
                <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                  Share Guide
                </h3>
                <div className="flex gap-3 items-center">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      currentUrl
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook (opens in a new tab)"
                    className="h-11 w-11 flex items-center justify-center rounded-xl bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] focus-visible:ring-offset-2"
                  >
                    <FaFacebookF size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      currentUrl
                    )}&text=${encodeURIComponent(metadata.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X (opens in a new tab)"
                    className="h-11 w-11 flex items-center justify-center rounded-xl bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2]/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DA1F2] focus-visible:ring-offset-2"
                  >
                    <FaTwitter size={16} aria-hidden="true" />
                  </a>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      aria-label={copied ? "Link copied to clipboard" : "Copy article link"}
                      className="h-11 w-11 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <FaLink size={16} aria-hidden="true" />
                    </button>
                    {copied && (
                      <span
                        role="status"
                        aria-live="polite"
                        className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-md pointer-events-none"
                      >
                        Copied!
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </section>

        {/* Bottom Recommended Articles (from related.more) */}
        {related.more.length > 0 && (
          <section className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 mb-8">
              Recommended Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.more.map((c) => (
                <BigCard key={c.slug} card={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
