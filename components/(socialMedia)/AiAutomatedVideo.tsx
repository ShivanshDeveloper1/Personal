"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { aiVideos, type AiVideoItem } from "@/contents/aidata";

type InstagramEmbed = {
  embedUrl: string;
  originalUrl: string;
};

function getInstagramEmbed(video: AiVideoItem): InstagramEmbed | null {
  const reelId = video.reelId?.trim();

  if (reelId) {
    if (!/^[\w-]+$/.test(reelId)) return null;

    return {
      embedUrl: `https://www.instagram.com/reel/${encodeURIComponent(reelId)}/embed/`,
      originalUrl: `https://www.instagram.com/reel/${encodeURIComponent(reelId)}/`,
    };
  }

  const instagramUrl = video.instagramUrl?.trim();
  if (!instagramUrl) return null;

  try {
    const url = new URL(instagramUrl);
    if (
      url.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(url.hostname)
    ) {
      return null;
    }

    const match = url.pathname.match(/^\/(reel|reels|p)\/([A-Za-z0-9_-]+)\/?/);
    if (!match) return null;

    const route = match[1] === "reels" ? "reel" : match[1];
    const postUrl = `https://www.instagram.com/${route}/${match[2]}/`;

    return {
      embedUrl: `${postUrl}embed/`,
      originalUrl: postUrl,
    };
  } catch {
    return null;
  }
}

function VideoCard({ video }: { video: AiVideoItem }) {
  const [unavailable, setUnavailable] = useState(false);
  const reduceMotion = useReducedMotion();
  const embed = getInstagramEmbed(video);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-colors duration-300 hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950">
        {embed && !unavailable ? (
          <iframe
            src={embed.embedUrl}
            title={`Instagram video: ${video.title}`}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setUnavailable(true)}
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="mb-5 h-12 w-12 text-blue-200"
              fill="none"
            >
              <rect
                x="6"
                y="6"
                width="36"
                height="36"
                rx="12"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2" />
              <circle cx="35" cy="13" r="2" fill="currentColor" />
            </svg>
            <p className="text-base font-semibold">
              {unavailable ? "Instagram embed unavailable" : "Video preview"}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-blue-100/80">
              {unavailable
                ? "This post may be private, removed, or temporarily unavailable."
                : embed
                  ? "Add a public Instagram Reel, post URL, or Reel ID."
                  : "Add a public Instagram Reel, post URL, or Reel ID in the data file."}
            </p>
            {unavailable && embed && (
              <a
                href={embed.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Try Instagram
              </a>
            )}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
          {video.type}
        </div>
        <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
          {video.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {video.description}
        </p>
        {embed && !unavailable && (
          <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
            If the post is unavailable, check that it is public and try again.
            {" "}
            <a
              href={embed.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
            >
              Open on Instagram
            </a>
          </p>
        )}
      </div>
    </motion.article>
  );
}

export default function AiAutomatedVideo() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="ai-video-heading"
      className="relative w-full overflow-hidden bg-white px-4 py-20 sm:px-6 md:py-24 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-14"
        >
          <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-blue-600" />
          <h2
            id="ai-video-heading"
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white"
          >
            AI-Generated Videos
            <span className="mt-2 block text-blue-600 dark:text-blue-400">
              Claude Automation
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            A selection of AI-generated and AI-edited videos, embedded directly
            from Instagram.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {aiVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
