"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  PlusCircle,
  Edit3,
  Trash2,
  ExternalLink,
  Layers,
  GitBranch,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Filter,
} from "lucide-react";
import AdminNav from "./components/AdminNav";

interface ContentBlock {
  type: string;
  text?: string;
  url?: string;
  items?: string[];
  rows?: string[][];
}

interface BlogMetadata {
  slug: string;
  title: string;
  primaryKeyword?: string;
  contentType?: "pillar" | "supporting" | "standalone";
  pillarSlug?: string;
  relatedSlugs?: string[];
  tldr?: string;
  category: string;
  tags: string[];
  publishDate: string;
  readTimeMinutes: number;
  featuredImage?: {
    url: string;
    altText: string;
  };
  summary: string;
  author?: {
    name: string;
    url?: string;
  };
}

interface BlogItem {
  _id?: string;
  post: {
    metadata: BlogMetadata;
    body: ContentBlock[];
  };
}

const ITEMS_PER_PAGE = 10;

function extractInternalBlogLinks(blocks: ContentBlock[]): string[] {
  const urls: string[] = [];
  if (!Array.isArray(blocks)) return urls;

  const markdownLinkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;

  for (const block of blocks) {
    if (block.type === "link" && block.url) {
      urls.push(block.url.trim());
    }
    if (block.text) {
      let match: RegExpExecArray | null;
      while ((match = markdownLinkRegex.exec(block.text)) !== null) {
        urls.push(match[2].trim());
      }
    }
    if (Array.isArray(block.items)) {
      for (const item of block.items) {
        let match: RegExpExecArray | null;
        while ((match = markdownLinkRegex.exec(item)) !== null) {
          urls.push(match[2].trim());
        }
      }
    }
  }

  return urls.filter(
    (u) => u.startsWith("/blogs/") || u.includes("webcontractor.in/blogs/")
  );
}

export default function AdminDashboardPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Filters & search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<
    "all" | "pillar" | "supporting" | "standalone"
  >("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [healthFilter, setHealthFilter] = useState<"all" | "warnings">("all");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState<BlogMetadata | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const fetchAllBlogs = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/blogs?all=true", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Failed to load blog posts");
      }
      const data = await res.json();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.blogs)
        ? data.blogs
        : [];
      setBlogs(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBlogs();
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, roleFilter, categoryFilter, healthFilter]);

  // Close modal on Escape
  useEffect(() => {
    if (!deleteTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDeleteTarget(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [deleteTarget]);

  // Unique categories across posts
  const categories = useMemo(() => {
    const set = new Set<string>();
    blogs.forEach((b) => {
      if (b.post?.metadata?.category) {
        set.add(b.post.metadata.category);
      }
    });
    return Array.from(set).sort();
  }, [blogs]);

  // Compute health status for each post
  const enrichedBlogs = useMemo(() => {
    // Also detect duplicate primary keywords across all posts
    const keywordCounts = new Map<string, number>();
    blogs.forEach((b) => {
      const kw = (b.post?.metadata?.primaryKeyword || "").trim().toLowerCase();
      if (kw) {
        keywordCounts.set(kw, (keywordCounts.get(kw) || 0) + 1);
      }
    });

    return blogs.map((item) => {
      const meta = item.post.metadata;
      const body = item.post.body || [];
      const internalLinks = extractInternalBlogLinks(body);
      const role = meta.contentType || "standalone";
      const warnings: string[] = [];

      if (role === "supporting" && !(meta.pillarSlug || "").trim()) {
        warnings.push("Orphan Cluster: Missing parent pillar (pillarSlug)");
      }
      if (
        role === "supporting" &&
        meta.pillarSlug &&
        !internalLinks.some((u) => u.includes(`/blogs/${meta.pillarSlug}`))
      ) {
        warnings.push("Missing in-body link back to parent pillar");
      }
      if (internalLinks.length < 3) {
        warnings.push(`Only ${internalLinks.length}/3+ in-body internal links`);
      }
      if (!(meta.primaryKeyword || "").trim()) {
        warnings.push("Missing primaryKeyword");
      } else {
        const kw = meta.primaryKeyword!.trim().toLowerCase();
        if ((keywordCounts.get(kw) || 0) > 1) {
          warnings.push(`Duplicate keyword: "${meta.primaryKeyword}"`);
        }
      }

      return {
        ...item,
        internalLinkCount: internalLinks.length,
        warnings,
      };
    });
  }, [blogs]);

  // KPI metrics
  const kpis = useMemo(() => {
    const total = enrichedBlogs.length;
    const pillars = enrichedBlogs.filter(
      (b) => b.post.metadata.contentType === "pillar"
    ).length;
    const clusters = enrichedBlogs.filter(
      (b) => b.post.metadata.contentType === "supporting"
    ).length;
    const standalones = enrichedBlogs.filter(
      (b) =>
        !b.post.metadata.contentType ||
        b.post.metadata.contentType === "standalone"
    ).length;
    const warningCount = enrichedBlogs.filter(
      (b) => b.warnings.length > 0
    ).length;

    return { total, pillars, clusters, standalones, warningCount };
  }, [enrichedBlogs]);

  // Filtered list
  const filteredBlogs = useMemo(() => {
    return enrichedBlogs.filter((item) => {
      const meta = item.post.metadata;
      const role = meta.contentType || "standalone";

      if (roleFilter !== "all" && role !== roleFilter) return false;
      if (categoryFilter !== "all" && meta.category !== categoryFilter)
        return false;
      if (healthFilter === "warnings" && item.warnings.length === 0)
        return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = (meta.title || "").toLowerCase().includes(q);
        const matchSlug = (meta.slug || "").toLowerCase().includes(q);
        const matchKw = (meta.primaryKeyword || "").toLowerCase().includes(q);
        const matchPillar = (meta.pillarSlug || "").toLowerCase().includes(q);
        if (!matchTitle && !matchSlug && !matchKw && !matchPillar) return false;
      }

      return true;
    });
  }, [enrichedBlogs, roleFilter, categoryFilter, healthFilter, searchQuery]);

  // Pagination slice
  const totalPages = Math.max(
    1,
    Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE)
  );
  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredBlogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBlogs, currentPage]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch("/api/blogs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: deleteTarget.slug }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.message || "Failed to delete post");
      }
      setBlogs((prev) =>
        prev.filter((b) => b.post.metadata.slug !== deleteTarget.slug)
      );
      setDeleteTarget(null);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setIsDeleting(false);
    }
  };

  const renderRoleBadge = (role?: string) => {
    if (role === "pillar") {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
          <Layers className="h-3.5 w-3.5" />
          Pillar Hub
        </span>
      );
    }
    if (role === "supporting") {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
          <GitBranch className="h-3.5 w-3.5" />
          Cluster Spoke
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-800/80 px-2.5 py-1 text-xs font-medium text-neutral-300">
        <FileText className="h-3.5 w-3.5" />
        Standalone
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* <AdminNav /> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Content Architecture &amp; Blog Manager
            </h1>
            <p className="mt-1 text-sm text-neutral-400">
              Manage Pillar Guides, Cluster Spokes, SEO schemas, and internal
              linking health.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={fetchAllBlogs}
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-sm font-medium text-neutral-300 transition hover:border-neutral-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              Refresh
            </button>

            {blogs.length > 0 && (
              <div className="flex items-center rounded-lg border border-indigo-500/30 bg-neutral-900 px-3 py-1.5 text-xs sm:text-sm font-medium text-indigo-200 shadow-sm">
                <Edit3 className="mr-2 h-4 w-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <label htmlFor="quick-edit-select" className="sr-only">
                  Quick Select Post to Edit
                </label>
                <select
                  id="quick-edit-select"
                  defaultValue=""
                  aria-label="Quick Select Post to Edit"
                  onChange={(e) => {
                    if (e.target.value) {
                      window.location.href = `/admin/edit-post/${encodeURIComponent(e.target.value)}`;
                    }
                  }}
                  className="bg-transparent text-xs sm:text-sm text-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer max-w-[160px] sm:max-w-[220px] truncate"
                >
                  <option value="" disabled className="bg-neutral-900 text-neutral-400">
                    Quick Edit Post...
                  </option>
                  {blogs.map((b) => (
                    <option
                      key={b.post.metadata.slug}
                      value={b.post.metadata.slug}
                      className="bg-neutral-900 text-neutral-100"
                    >
                      {b.post.metadata.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Link
              href="/admin/create-post"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              New Article
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" role="region" aria-label="Article metric filters">
          <button
            type="button"
            aria-pressed={roleFilter === "all" && healthFilter === "all"}
            onClick={() => {
              setRoleFilter("all");
              setHealthFilter("all");
            }}
            className={`rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              roleFilter === "all" && healthFilter === "all"
                ? "border-indigo-500/60 bg-indigo-950/20"
                : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
              Total Articles
            </p>
            <p className="mt-2 text-2xl font-bold text-white">{kpis.total}</p>
          </button>

          <button
            type="button"
            aria-pressed={roleFilter === "pillar"}
            onClick={() => {
              setRoleFilter("pillar");
              setHealthFilter("all");
            }}
            className={`rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              roleFilter === "pillar"
                ? "border-indigo-500 bg-indigo-950/30"
                : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-indigo-300">
                Pillar Guides
              </p>
              <Layers className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">{kpis.pillars}</p>
          </button>

          <button
            type="button"
            aria-pressed={roleFilter === "supporting"}
            onClick={() => {
              setRoleFilter("supporting");
              setHealthFilter("all");
            }}
            className={`rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              roleFilter === "supporting"
                ? "border-emerald-500 bg-emerald-950/30"
                : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-300">
                Cluster Spokes
              </p>
              <GitBranch className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">
              {kpis.clusters}
            </p>
          </button>

          <button
            type="button"
            aria-pressed={roleFilter === "standalone"}
            onClick={() => {
              setRoleFilter("standalone");
              setHealthFilter("all");
            }}
            className={`rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
              roleFilter === "standalone"
                ? "border-neutral-500 bg-neutral-800/60"
                : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                Standalone
              </p>
              <FileText className="h-4 w-4 text-neutral-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">
              {kpis.standalones}
            </p>
          </button>

          <button
            type="button"
            aria-pressed={healthFilter === "warnings"}
            onClick={() =>
              setHealthFilter((prev) =>
                prev === "warnings" ? "all" : "warnings"
              )
            }
            className={`col-span-2 rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:col-span-1 ${
              healthFilter === "warnings"
                ? "border-amber-500 bg-amber-950/30"
                : "border-neutral-800 bg-neutral-900/60 hover:border-neutral-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-amber-300">
                SEO / Link Warnings
              </p>
              <AlertTriangle className="h-4 w-4 text-amber-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-bold text-amber-300">
              {kpis.warningCount}
            </p>
          </button>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <label htmlFor="admin-search-input" className="sr-only">
              Search articles by title, slug, primary keyword, or parent pillar
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" aria-hidden="true" />
            <input
              id="admin-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, slug, primary keyword, or parent pillar..."
              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 pl-10 pr-4 text-sm text-neutral-100 placeholder-neutral-500 focus:border-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            />
          </div>

          {/* Filter Pills & Category Dropdown */}
          <div className="flex flex-wrap items-center gap-2" role="region" aria-label="Table filters">
            <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-950 p-1">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "pillar", label: "Pillars" },
                  { id: "supporting", label: "Clusters" },
                  { id: "standalone", label: "Standalone" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={roleFilter === tab.id}
                  onClick={() => setRoleFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    roleFilter === tab.id
                      ? "bg-indigo-600 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5">
              <Filter className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="bg-transparent text-xs font-medium text-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
              >
                <option value="all" className="bg-neutral-900">
                  All Categories
                </option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-neutral-900">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Table Card */}
        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-900/90 text-xs uppercase tracking-wider text-neutral-400">
                  <th className="px-4 py-3.5 font-semibold">Article</th>
                  <th className="px-4 py-3.5 font-semibold">
                    Architecture Role
                  </th>
                  <th className="px-4 py-3.5 font-semibold">
                    Target Keyword &amp; Category
                  </th>
                  <th className="px-4 py-3.5 font-semibold">
                    SEO &amp; Link Health
                  </th>
                  <th className="px-4 py-3.5 font-semibold">Published</th>
                  <th className="px-4 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/70">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-neutral-400"
                    >
                      Loading blog posts...
                    </td>
                  </tr>
                ) : paginatedBlogs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-neutral-400"
                    >
                      No articles match your current filters.
                    </td>
                  </tr>
                ) : (
                  paginatedBlogs.map((item) => {
                    const meta = item.post.metadata;
                    const formattedDate = meta.publishDate
                      ? new Date(meta.publishDate).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—";

                    return (
                      <tr
                        key={meta.slug}
                        className="transition hover:bg-neutral-900/80"
                      >
                        {/* Title & Slug */}
                        <td className="max-w-xs px-4 py-4 align-top">
                          <Link
                            href={`/admin/edit-post/${encodeURIComponent(meta.slug)}`}
                            className="group block font-semibold text-white transition hover:text-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                            title={`Click to edit: ${meta.title}`}
                          >
                            <span className="line-clamp-2 group-hover:underline">
                              {meta.title}
                            </span>
                          </Link>
                          <div className="mt-1 font-mono text-xs text-neutral-400">
                            /blogs/{meta.slug}
                          </div>
                        </td>

                        {/* Role & Parent Pillar */}
                        <td className="px-4 py-4 align-top">
                          <div>{renderRoleBadge(meta.contentType)}</div>
                          {meta.contentType === "supporting" && (
                            <div className="mt-1.5 text-xs text-neutral-400">
                              Hub:{" "}
                              {meta.pillarSlug ? (
                                <span className="font-mono text-indigo-300">
                                  {meta.pillarSlug}
                                </span>
                              ) : (
                                <span className="font-semibold text-amber-400">
                                  Unassigned (Orphan)
                                </span>
                              )}
                            </div>
                          )}
                        </td>

                        {/* Primary Keyword & Category */}
                        <td className="px-4 py-4 align-top">
                          {meta.primaryKeyword ? (
                            <div className="text-xs font-medium text-emerald-300">
                              🎯 {meta.primaryKeyword}
                            </div>
                          ) : (
                            <div className="text-xs italic text-neutral-500">
                              No primary keyword
                            </div>
                          )}
                          <div className="mt-1 inline-block rounded bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300">
                            {meta.category}
                          </div>
                        </td>

                        {/* Link & SEO Health */}
                        <td className="px-4 py-4 align-top">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-300">
                            <span>
                              In-body links: {item.internalLinkCount}
                            </span>
                          </div>
                          {item.warnings.length === 0 ? (
                            <div className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Healthy
                            </div>
                          ) : (
                            <ul className="mt-1.5 space-y-1">
                              {item.warnings.map((w, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-1 text-xs text-amber-300"
                                >
                                  <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-400" />
                                  <span>{w}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>

                        {/* Publish Date */}
                        <td className="whitespace-nowrap px-4 py-4 align-top text-xs text-neutral-400">
                          <div>{formattedDate}</div>
                          <div className="mt-0.5 text-neutral-400">
                            {meta.readTimeMinutes || 5} min read
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="whitespace-nowrap px-4 py-4 text-right align-top">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/admin/edit-post/${encodeURIComponent(
                                meta.slug
                              )}`}
                              aria-label={`Edit article: ${meta.title}`}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-semibold text-indigo-200 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-900/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                              title="Edit Article"
                            >
                              <Edit3 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                              Edit
                            </Link>
                            <Link
                              href={`/blogs/${encodeURIComponent(meta.slug)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View live post: ${meta.title} (opens in a new tab)`}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-neutral-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                              title="View Live Post"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              Live
                            </Link>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(meta)}
                              aria-label={`Delete article: ${meta.title}`}
                              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-red-900/50 bg-red-950/30 px-2.5 py-1.5 text-xs font-medium text-red-300 transition hover:border-red-500 hover:bg-red-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                              title="Delete Article"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-neutral-800 bg-neutral-900/80 px-4 py-3 sm:flex-row">
            <p className="text-xs text-neutral-400">
              Showing{" "}
              <span className="font-semibold text-neutral-200">
                {filteredBlogs.length === 0
                  ? 0
                  : (currentPage - 1) * ITEMS_PER_PAGE + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-neutral-200">
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredBlogs.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-neutral-200">
                {filteredBlogs.length}
              </span>{" "}
              articles
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Prev
              </button>
              <span className="text-xs font-medium text-neutral-300" aria-current="page">
                Page {currentPage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                aria-label="Next page"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          aria-describedby="delete-dialog-desc"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
            <h2 id="delete-dialog-title" className="text-lg font-bold text-white">
              Delete Article?
            </h2>
            <p id="delete-dialog-desc" className="mt-2 text-sm text-neutral-300">
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-white">
                &ldquo;{deleteTarget.title}&rdquo;
              </span>{" "}
              (<span className="font-mono text-xs">/blogs/{deleteTarget.slug}</span>)?
            </p>
            {deleteTarget.contentType === "pillar" && (
              <div className="mt-3 rounded-lg border border-amber-500/40 bg-amber-950/30 p-3 text-xs text-amber-200">
                Warning: This is a <strong>Pillar Guide</strong>. Deleting it may
                leave its cluster articles without an active hub page.
              </div>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                autoFocus
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-200 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

