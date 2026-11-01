"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import Image from "next/image";
import { BookOpen, Sparkles, Filter } from "lucide-react";

const getImagePath = (path: string) => {
  if (!path) return "/main.png";
  if (path.startsWith("http")) return path;
  const cleanPath = path.replace(/^\.+/, "");
  return cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
};

interface FeaturedProps {
  initialBlogs: any[];
}

const CATEGORY_TABS = [
  { id: "all", label: "All Posts" },
  { id: "pillar", label: "Pillar Guides (Hubs)" },
  { id: "healthcare", label: "Healthcare" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "education", label: "Education" },
] as const;

export const Featured = ({ initialBlogs = [] }: FeaturedProps) => {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [skip, setSkip] = useState(initialBlogs.length);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialBlogs.length >= 8);

  const loadMoreBlogs = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/blogs?limit=8&skip=${skip}`);
      const newBlogs = await res.json();

      if (!Array.isArray(newBlogs) || newBlogs.length < 8) {
        setHasMore(false);
      }
      if (Array.isArray(newBlogs) && newBlogs.length > 0) {
        setBlogs((prev) => [...prev, ...newBlogs]);
        setSkip((prev) => prev + newBlogs.length);
      }
    } catch (err) {
      console.error("Failed to load more blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredBlogs = useMemo(() => {
    if (activeTab === "all") return blogs;

    if (activeTab === "pillar") {
      return blogs.filter(
        (b) => b?.post?.metadata?.contentType === "pillar"
      );
    }

    if (activeTab === "healthcare") {
      return blogs.filter((b) => {
        const cat = (b?.post?.metadata?.category || "").toLowerCase();
        const tags = (b?.post?.metadata?.tags || []).join(" ").toLowerCase();
        return (
          cat.includes("health") ||
          cat.includes("hospital") ||
          cat.includes("clinic") ||
          tags.includes("health") ||
          tags.includes("hospital")
        );
      });
    }

    if (activeTab === "ecommerce") {
      return blogs.filter((b) => {
        const cat = (b?.post?.metadata?.category || "").toLowerCase();
        const tags = (b?.post?.metadata?.tags || []).join(" ").toLowerCase();
        return (
          cat.includes("ecom") ||
          cat.includes("shop") ||
          cat.includes("d2c") ||
          tags.includes("ecom") ||
          tags.includes("shopify")
        );
      });
    }

    if (activeTab === "education") {
      return blogs.filter((b) => {
        const cat = (b?.post?.metadata?.category || "").toLowerCase();
        const tags = (b?.post?.metadata?.tags || []).join(" ").toLowerCase();
        return (
          cat.includes("edu") ||
          cat.includes("school") ||
          cat.includes("college") ||
          cat.includes("lms") ||
          tags.includes("edu") ||
          tags.includes("course")
        );
      });
    }

    return blogs;
  }, [blogs, activeTab]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 14 },
    },
  };

  return (
    <main className="min-h-screen pt-28 pb-20 bg-white dark:bg-[#030712] text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-800 dark:text-cyan-400 text-xs font-semibold tracking-wide uppercase mb-4 shadow-sm">
            <Sparkles size={14} />
            Topical Authority Hub
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-400 tracking-tight leading-tight">
            Web Development & Website Cost Guides
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            In-depth commercial pricing breakdowns, architectural blueprints, and engineering ROI analyses for high-growth businesses in India.
          </p>

          {/* Interactive Category Filter Controls */}
          <div className="mt-10 flex items-center justify-center gap-2 flex-wrap" role="region" aria-label="Article category filters">
            <span className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 mr-2 font-medium">
              <Filter size={14} aria-hidden="true" /> Filter:
            </span>
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#030712] ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 scale-105"
                      : "bg-gray-100 dark:bg-gray-900/80 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 border border-gray-200/80 dark:border-gray-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Post Grid */}
        {filteredBlogs.length > 0 ? (
          <motion.section
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={activeTab}
          >
            {filteredBlogs.map((cur, index) => {
              const meta = cur?.post?.metadata ?? {};
              const isPillar = meta.contentType === "pillar";
              const slug = meta.slug || "";

              return (
                <motion.div
                  key={`${slug}-${index}`}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="h-full flex flex-col"
                >
                  <Link
                    href={`/blogs/${encodeURIComponent(slug)}`}
                    className={`group flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-[#0b1120] border transition-all duration-300 shadow-md hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#030712] ${
                      isPillar
                        ? "border-purple-400/50 dark:border-purple-500/40 hover:border-purple-400 hover:shadow-purple-500/10"
                        : "border-gray-200 dark:border-gray-800/80 hover:border-cyan-400/50 hover:shadow-cyan-500/10"
                    }`}
                  >
                    {/* Featured Image */}
                    <div className="relative w-full aspect-video overflow-hidden bg-gray-100 dark:bg-gray-900">
                      <Image
                        src={getImagePath(meta.featuredImage?.url)}
                        alt={meta.featuredImage?.altText || meta.title || "Blog cover"}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />

                      {/* Pillar Guide Distinction Badge */}
                      {isPillar && (
                        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-purple-600/90 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md flex items-center gap-1.5">
                          <BookOpen size={12} aria-hidden="true" />
                          Pillar Guide
                        </div>
                      )}
                    </div>

                    {/* Content Details */}
                    <div className="p-6 flex flex-col flex-1 gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-wide">
                          {meta.category || "Website Cost & ROI"}
                        </span>
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          {meta.readTimeMinutes || 5} min read
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors duration-200 leading-snug line-clamp-2">
                        {meta.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 leading-relaxed mt-1">
                        {meta.summary || "Read the complete guide and breakdown on WebContractor."}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                        <span>{meta.publishDate || "Updated 2026"}</span>
                        <span className="font-semibold text-cyan-700 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
                          Read Guide →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.section>
        ) : (
          <div className="py-20 text-center rounded-2xl bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800">
            <BookOpen className="mx-auto text-gray-400 dark:text-gray-600 mb-3" size={36} aria-hidden="true" />
            <p className="text-lg font-bold text-gray-800 dark:text-gray-200">
              No articles found in this category yet.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Check back soon or select another category above.
            </p>
          </div>
        )}

        {/* Load More Button */}
        {hasMore && activeTab === "all" && (
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={loadMoreBlogs}
              disabled={loading}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold transition-all shadow-md shadow-cyan-500/20 active:scale-95 disabled:opacity-50 cursor-pointer text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#030712]"
            >
              {loading ? "Loading Guides..." : "Explore More Articles"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default Featured;
