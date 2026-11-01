"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  FaUpload,
  FaPlus,
  FaTrash,
  FaArrowUp,
  FaArrowDown,
  FaYoutube,
  FaInstagram,
  FaFilePdf,
  FaHeading,
  FaParagraph,
  FaList,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";
import {
  BookOpen,
  GitBranch,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Link2,
} from "lucide-react";

export type ContentBlock =
  | { type: "heading"; level: number; text: string; content?: string }
  | { type: "paragraph"; text: string; content?: string }
  | { type: "list"; items: string[] }
  | { type: "youtube"; videoId: string }
  | { type: "instagram"; videoId: string }
  | { type: "pdf"; title: string; url: string }
  | { type: "html"; content: string };

interface BlogFormProps {
  mode: "create" | "edit";
  initialPost?: any;
  originalSlug?: string;
}

const CATEGORY_PRESETS = [
  "Healthcare Web Development",
  "Ecommerce Web Development",
  "Education Web Development",
  "Website Cost & ROI",
];

function normalizeBlocks(rawBody: any[]): ContentBlock[] {
  if (!Array.isArray(rawBody)) return [];
  const flat: ContentBlock[] = [];

  for (const b of rawBody) {
    if (!b || typeof b !== "object") continue;
    if (b.type === "section") {
      if (b.heading) {
        flat.push({ type: "heading", level: 2, text: String(b.heading) });
      }
      if (Array.isArray(b.content)) {
        flat.push(...normalizeBlocks(b.content));
      }
      continue;
    }
    if (b.type === "heading") {
      flat.push({
        type: "heading",
        level: Number(b.level) || 2,
        text: String(b.text ?? b.content ?? ""),
      });
    } else if (b.type === "paragraph") {
      flat.push({
        type: "paragraph",
        text: String(b.text ?? b.content ?? ""),
      });
    } else if (b.type === "list") {
      flat.push({
        type: "list",
        items: Array.isArray(b.items) ? b.items.map(String) : [""],
      });
    } else if (b.type === "youtube" || b.type === "Youtube") {
      flat.push({ type: "youtube", videoId: String(b.videoId ?? "") });
    } else if (b.type === "instagram" || b.type === "Instagram") {
      flat.push({ type: "instagram", videoId: String(b.videoId ?? "") });
    } else if (b.type === "pdf") {
      flat.push({
        type: "pdf",
        title: String(b.title ?? ""),
        url: String(b.url ?? ""),
      });
    } else if (b.type === "html" || b.type === "embed") {
      flat.push({ type: "html", content: String(b.content ?? "") });
    }
  }
  return flat;
}

export default function BlogForm({
  mode,
  initialPost,
  originalSlug,
}: BlogFormProps) {
  const router = useRouter();
  // Support both full document { post: { metadata, body } } and direct post { metadata, body }
  const postObj = initialPost?.post ?? initialPost ?? {};
  const initMeta = postObj?.metadata ?? {};
  const initBody = postObj?.body ?? [];

  // --- ARCHITECTURE & HIERARCHY STATE ---
  const [contentType, setContentType] = useState<
    "pillar" | "supporting" | "standalone"
  >(initMeta.contentType || "standalone");
  const [pillarSlug, setPillarSlug] = useState<string>(
    initMeta.pillarSlug || ""
  );
  const [relatedSlugsInput, setRelatedSlugsInput] = useState<string>(
    Array.isArray(initMeta.relatedSlugs) ? initMeta.relatedSlugs.join(", ") : ""
  );
  const [availablePillars, setAvailablePillars] = useState<
    Array<{ slug: string; title: string; category: string }>
  >([]);
  const [allPostSlugs, setAllPostSlugs] = useState<
    Array<{ slug: string; title: string; contentType: string }>
  >([]);

  // --- METADATA & SEO STATE ---
  const [title, setTitle] = useState<string>(initMeta.title || "");
  const [slug, setSlug] = useState<string>(initMeta.slug || "");
  const [primaryKeyword, setPrimaryKeyword] = useState<string>(
    initMeta.primaryKeyword || ""
  );
  const [keywordConflict, setKeywordConflict] = useState<{
    conflict: boolean;
    post?: { title: string; slug: string };
  }>({ conflict: false });
  const [checkingKeyword, setCheckingKeyword] = useState(false);

  const [category, setCategory] = useState<string>(
    initMeta.category || "Healthcare Web Development"
  );
  const [tagsInput, setTagsInput] = useState<string>(
    Array.isArray(initMeta.tags) ? initMeta.tags.join(", ") : ""
  );
  const [publishDate, setPublishDate] = useState<string>(
    initMeta.publishDate || new Date().toISOString().split("T")[0]
  );
  const [readTimeMinutes, setReadTimeMinutes] = useState<number>(
    Number(initMeta.readTimeMinutes) || 6
  );
  const [summary, setSummary] = useState<string>(initMeta.summary || "");
  const [tldr, setTldr] = useState<string>(initMeta.tldr || "");
  const [authorName, setAuthorName] = useState<string>(
    initMeta.author?.name || "Shivansh Singh"
  );
  const [authorUrl, setAuthorUrl] = useState<string>(
    initMeta.author?.url || "https://webcontractor.in/about"
  );

  // --- FEATURED IMAGE STATE ---
  const [featuredImageUrl, setFeaturedImageUrl] = useState<string>(
    initMeta.featuredImage?.url || ""
  );
  const [featuredImageAlt, setFeaturedImageAlt] = useState<string>(
    initMeta.featuredImage?.altText || ""
  );
  const [uploadingImage, setUploadingImage] = useState(false);

  // --- BODY BLOCKS STATE ---
  const [bodyBlocks, setBodyBlocks] = useState<ContentBlock[]>(() =>
    normalizeBlocks(initBody)
  );
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string>("");

  // Load existing pillars and posts for selectors
  useEffect(() => {
    async function loadReferenceData() {
      try {
        const [pillarsRes, allRes] = await Promise.all([
          fetch("/api/blogs?contentType=pillar"),
          fetch("/api/blogs?all=true"),
        ]);
        if (pillarsRes.ok) {
          const pData = await pillarsRes.json();
          if (Array.isArray(pData)) {
            setAvailablePillars(
              pData.filter((p) => p.slug !== (originalSlug || slug))
            );
          }
        }
        if (allRes.ok) {
          const allData = await allRes.json();
          if (Array.isArray(allData)) {
            setAllPostSlugs(
              allData
                .map((d: any) => ({
                  slug: d?.post?.metadata?.slug || "",
                  title: d?.post?.metadata?.title || "",
                  contentType: d?.post?.metadata?.contentType || "standalone",
                }))
                .filter((d) => Boolean(d.slug))
            );
          }
        }
      } catch (err) {
        console.error("Error loading reference posts:", err);
      }
    }
    loadReferenceData();
  }, [originalSlug]);

  // Debounced pre-flight check for primaryKeyword cannibalization
  useEffect(() => {
    const trimmed = primaryKeyword.trim();
    if (!trimmed) {
      setKeywordConflict({ conflict: false });
      return;
    }

    const timer = setTimeout(async () => {
      setCheckingKeyword(true);
      try {
        const exclude = mode === "edit" ? originalSlug || slug : "";
        const res = await fetch(
          `/api/blogs?checkKeyword=${encodeURIComponent(
            trimmed
          )}&excludeSlug=${encodeURIComponent(exclude)}`
        );
        if (res.ok) {
          const data = await res.json();
          setKeywordConflict(data);
        }
      } catch (err) {
        console.error("Keyword check failed:", err);
      } finally {
        setCheckingKeyword(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [primaryKeyword, mode, originalSlug, slug]);

  // Auto-generate slug from title only in create mode (unless user manually edits slug)
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (mode === "create") {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      );
    }
  };

  // --- REAL-TIME SEO & INTERNAL LINK VALIDATION ---
  const seoAudit = useMemo(() => {
    let allText = "";
    const internalLinks: Array<{ text: string; url: string }> = [];
    const genericAnchors: string[] = [];

    bodyBlocks.forEach((b) => {
      if (b.type === "heading" || b.type === "paragraph") {
        allText += " " + (b.text || "");
      } else if (b.type === "list") {
        allText += " " + b.items.join(" ");
      }
    });

    const linkRegex = /\[(.*?)\]\((.*?)\)/g;
    let match: RegExpExecArray | null;
    while ((match = linkRegex.exec(allText)) !== null) {
      const anchor = match[1].trim();
      const url = match[2].trim();
      const isInternal =
        url.startsWith("/") || url.includes("webcontractor.in");
      if (isInternal) {
        internalLinks.push({ text: anchor, url });
        if (
          ["click here", "here", "link", "read more", "this article"].includes(
            anchor.toLowerCase()
          )
        ) {
          genericAnchors.push(anchor);
        }
      }
    }

    const words = allText
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    const relatedSlugsArr = relatedSlugsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const hasLinkToParentPillar =
      contentType !== "supporting" ||
      !pillarSlug ||
      internalLinks.some((l) => l.url.includes(`/blogs/${pillarSlug}`));

    const targetMinWords =
      contentType === "pillar" ? 2500 : contentType === "supporting" ? 800 : 300;

    const isOrphanRisk = internalLinks.length < 3;

    return {
      words,
      targetMinWords,
      internalLinksCount: internalLinks.length,
      relatedSlugsCount: relatedSlugsArr.length,
      isOrphanRisk,
      hasLinkToParentPillar,
      genericAnchors,
    };
  }, [bodyBlocks, contentType, pillarSlug, relatedSlugsInput]);

  // --- CLOUDINARY UPLOAD HANDLER ---
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.url) {
        setFeaturedImageUrl(data.url);
      } else {
        alert("Upload failed: " + data.error);
      }
    } catch (err) {
      alert("Error uploading image");
    } finally {
      setUploadingImage(false);
    }
  };

  // --- BLOCK MANAGEMENT ---
  const addBlock = (type: ContentBlock["type"]) => {
    switch (type) {
      case "heading":
        setBodyBlocks((prev) => [
          ...prev,
          { type: "heading", level: 2, text: "" },
        ]);
        break;
      case "paragraph":
        setBodyBlocks((prev) => [...prev, { type: "paragraph", text: "" }]);
        break;
      case "list":
        setBodyBlocks((prev) => [...prev, { type: "list", items: [""] }]);
        break;
      case "youtube":
        setBodyBlocks((prev) => [...prev, { type: "youtube", videoId: "" }]);
        break;
      case "instagram":
        setBodyBlocks((prev) => [...prev, { type: "instagram", videoId: "" }]);
        break;
      case "pdf":
        setBodyBlocks((prev) => [
          ...prev,
          { type: "pdf", title: "", url: "" },
        ]);
        break;
    }
  };

  const updateBlock = (index: number, updatedBlock: ContentBlock) => {
    const newBlocks = [...bodyBlocks];
    newBlocks[index] = updatedBlock;
    setBodyBlocks(newBlocks);
  };

  const removeBlock = (index: number) => {
    setBodyBlocks((prev) => prev.filter((_, i) => i !== index));
  };

  const moveBlock = (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === bodyBlocks.length - 1)
    )
      return;

    const newBlocks = [...bodyBlocks];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[targetIndex];
    newBlocks[targetIndex] = temp;
    setBodyBlocks(newBlocks);
  };

  const toggleRelatedSlug = (candidateSlug: string) => {
    const current = relatedSlugsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (current.includes(candidateSlug)) {
      setRelatedSlugsInput(
        current.filter((s) => s !== candidateSlug).join(", ")
      );
    } else if (current.length < 3) {
      setRelatedSlugsInput([...current, candidateSlug].join(", "));
    }
  };

  // --- FORM SUBMIT ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim() || !slug.trim() || !featuredImageUrl.trim()) {
      setFormError("Please fill in Title, URL Slug, and Featured Image URL.");
      return;
    }

    if (contentType === "supporting" && !pillarSlug.trim()) {
      setFormError(
        "Cluster Articles must select a Parent Pillar Guide to prevent orphan hierarchy."
      );
      return;
    }

    if (keywordConflict.conflict) {
      setFormError(
        `Keyword Cannibalization Error: "${primaryKeyword}" is already targeted by "${keywordConflict.post?.title}". Choose a distinct primary keyword.`
      );
      return;
    }

    setSubmitting(true);

    const tagsArray = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const relatedSlugsArray = relatedSlugsInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => Boolean(s) && s !== slug.trim())
      .slice(0, 3);

    const payload = {
      post: {
        metadata: {
          slug: slug.trim(),
          title: title.trim(),
          primaryKeyword: primaryKeyword.trim() || undefined,
          contentType,
          pillarSlug: contentType === "supporting" ? pillarSlug.trim() : null,
          relatedSlugs: relatedSlugsArray,
          tldr: tldr.trim(),
          category: category.trim() || "Website Cost & ROI",
          tags: tagsArray,
          publishDate,
          readTimeMinutes: Number(readTimeMinutes) || 5,
          featuredImage: {
            url: featuredImageUrl.trim(),
            altText: featuredImageAlt.trim() || title.trim(),
          },
          summary: summary.trim(),
          author: {
            name: authorName.trim() || "Shivansh Singh",
            url: authorUrl.trim() || "https://webcontractor.in/about",
          },
        },
        body: bodyBlocks,
      },
    };

    try {
      const endpoint =
        mode === "edit"
          ? `/api/blogs/${encodeURIComponent(originalSlug || slug)}`
          : "/api/blogs";
      const method = mode === "edit" ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && (data.success || data._id || data.doc)) {
        router.push("/admin");
        router.refresh();
      } else {
        setFormError(data.error || data.message || "Failed to save post.");
      }
    } catch (err) {
      setFormError("Failed to connect to backend server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wide mb-2">
            {mode === "edit" ? "Edit Blog Article" : "New Blog Article"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {mode === "edit" ? `Editing: ${title || originalSlug}` : "Publish SEO Pillar / Cluster Post"}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Structured for topical authority, schema graphs, and internal link compounding.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || keywordConflict.conflict}
            className="flex-1 sm:flex-initial px-6 py-2.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold rounded-xl transition shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
          >
            {submitting ? (
              <>
                <FaSpinner className="animate-spin" /> Saving...
              </>
            ) : mode === "edit" ? (
              "Update Article"
            ) : (
              "Publish Article"
            )}
          </button>
        </div>
      </div>

      {formError && (
        <div
          role="alert"
          aria-live="assertive"
          className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-3"
        >
          <AlertTriangle size={18} className="text-red-400 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* SECTION 1: CONTENT ARCHITECTURE & HIERARCHY */}
        <div className="bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-purple-500/15 text-purple-400 font-bold text-xs border border-purple-500/30">
              01
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-100">
                Pillar & Cluster Content Architecture
              </h2>
              <p className="text-xs text-slate-400">
                Define how this article sits in your hub-and-spoke internal link graph.
              </p>
            </div>
          </div>

          {/* Content Role Cards */}
          <div
            role="radiogroup"
            aria-label="Content Architecture Role"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[
              {
                id: "pillar" as const,
                label: "Pillar Guide (Hub)",
                desc: "2,500–4,500w comprehensive master guide anchoring a topic hub.",
                icon: BookOpen,
                accent: "purple",
              },
              {
                id: "supporting" as const,
                label: "Cluster Article (Spoke)",
                desc: "800–2,000w focused deep-dive that links UP to a parent Pillar.",
                icon: GitBranch,
                accent: "cyan",
              },
              {
                id: "standalone" as const,
                label: "Standalone Post",
                desc: "Independent article, release note, or case study outside a hub.",
                icon: FileText,
                accent: "slate",
              },
            ].map((role) => {
              const Icon = role.icon;
              const active = contentType === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setContentType(role.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    active
                      ? "bg-cyan-500/10 border-cyan-400 ring-2 ring-cyan-500/20"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`p-2 rounded-lg ${
                        active
                          ? "bg-cyan-500/20 text-cyan-300"
                          : "bg-slate-900 text-slate-400"
                      }`}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        active ? "border-cyan-400 bg-cyan-400" : "border-slate-700"
                      }`}
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-white">{role.label}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{role.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Parent Pillar Selector (Only for Cluster / Supporting posts) */}
          {contentType === "supporting" && (
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-3">
              <label
                htmlFor="blog-parent-pillar"
                className="block text-xs font-bold uppercase tracking-wider text-purple-300"
              >
                Parent Pillar Guide (Required for Cluster Spokes) *
              </label>
              <select
                id="blog-parent-pillar"
                value={pillarSlug}
                onChange={(e) => setPillarSlug(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-400 focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <option value="">-- Select Parent Pillar Guide --</option>
                {availablePillars.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title} (/blogs/{p.slug})
                  </option>
                ))}
              </select>
              {availablePillars.length === 0 && (
                <p className="text-xs text-amber-400">
                  Tip: No published Pillar Guides found in DB yet. You can also type a pillar slug manually below:
                </p>
              )}
              <input
                id="blog-parent-pillar-manual"
                type="text"
                aria-label="Parent pillar slug manual input"
                value={pillarSlug}
                onChange={(e) => setPillarSlug(e.target.value)}
                placeholder="Or enter parent pillar slug manually (e.g. hospital-website-development-cost-india)"
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-purple-300 placeholder-slate-500 focus:outline-none focus:border-purple-400 focus-visible:ring-2 focus-visible:ring-purple-400"
              />
            </div>
          )}

          {/* Curated Lateral / Related Slugs */}
          <div className="space-y-2">
            <label
              htmlFor="blog-related-slugs"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
            >
              Related / Lateral Article Slugs (Up to 3, comma-separated)
            </label>
            <input
              id="blog-related-slugs"
              type="text"
              value={relatedSlugsInput}
              onChange={(e) => setRelatedSlugsInput(e.target.value)}
              placeholder="e.g. shopify-vs-custom-nextjs-ecommerce-cost-india, indian-payment-gateway-integration-charges"
              className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-xs font-mono"
            />
            {allPostSlugs.length > 0 && (
              <div className="pt-1">
                <p className="text-[11px] text-slate-400 mb-1.5">
                  Click to toggle existing articles:
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                  {allPostSlugs
                    .filter((item) => item.slug !== slug)
                    .map((item) => {
                      const selected = relatedSlugsInput
                        .split(",")
                        .map((s) => s.trim())
                        .includes(item.slug);
                      return (
                        <button
                          key={item.slug}
                          type="button"
                          onClick={() => toggleRelatedSlug(item.slug)}
                          aria-pressed={selected}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                            selected
                              ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                          }`}
                        >
                          {selected ? "✓ " : "+ "}
                          {item.slug}
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: METADATA, TARGET KEYWORD & SEO */}
        <div className="bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 font-bold text-xs border border-cyan-500/20">
              02
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-100">
                Article Metadata, Target Keyword & AEO Summary
              </h2>
              <p className="text-xs text-slate-400">
                Configures title, canonical slug, cannibalization check, and AI executive summary.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="blog-title"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Article Title (H1) <span className="text-cyan-400">*</span>
              </label>
              <input
                id="blog-title"
                type="text"
                value={title}
                onChange={handleTitleChange}
                required
                placeholder="e.g. Hospital Website Development Cost in India (2026 Guide)"
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="blog-slug"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                URL Slug (/blogs/[slug]) <span className="text-cyan-400">*</span>
              </label>
              <input
                id="blog-slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                placeholder="hospital-website-development-cost-india"
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-cyan-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm font-mono"
              />
              <p className="text-[11px] text-slate-400 mt-1 font-mono">
                Canonical: https://webcontractor.in/blogs/{slug || "..."}
              </p>
            </div>

            {/* Primary Keyword with Live Cannibalization Check */}
            <div className="md:col-span-2">
              <label
                htmlFor="blog-primary-keyword"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Primary Target Keyword (Cannibalization Guard)
              </label>
              <div className="relative">
                <input
                  id="blog-primary-keyword"
                  type="text"
                  value={primaryKeyword}
                  onChange={(e) => setPrimaryKeyword(e.target.value)}
                  placeholder="e.g. hospital website development cost in india"
                  className={`w-full bg-slate-950/70 border rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus-visible:ring-2 text-sm ${
                    keywordConflict.conflict
                      ? "border-red-500 focus:border-red-500 focus-visible:ring-red-500"
                      : "border-slate-800 focus:border-cyan-500 focus-visible:ring-cyan-500"
                  }`}
                />
                {checkingKeyword && (
                  <span className="absolute right-3 top-3 text-xs text-slate-400">
                    Checking...
                  </span>
                )}
              </div>
              {keywordConflict.conflict ? (
                <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1.5 font-medium">
                  <AlertTriangle size={14} aria-hidden="true" />
                  Cannibalization Conflict: Already targeted by &ldquo;{keywordConflict.post?.title}&rdquo; (/blogs/{keywordConflict.post?.slug})
                </p>
              ) : primaryKeyword.trim() ? (
                <p className="text-xs text-emerald-400 mt-1.5 flex items-center gap-1.5">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Target keyword is unique across all published posts.
                </p>
              ) : null}
            </div>

            {/* Category with Quick Presets */}
            <div>
              <label
                htmlFor="blog-category"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Category
              </label>
              <input
                id="blog-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm"
              />
              <div className="flex flex-wrap gap-1.5 mt-2" role="region" aria-label="Category quick presets">
                {CATEGORY_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCategory(preset)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      category === preset
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                        : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="blog-tags"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Tags (Comma-separated)
              </label>
              <input
                id="blog-tags"
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Next.js, Website Cost India, Healthcare Portal, ROI"
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="blog-publish-date"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Publish Date
              </label>
              <input
                id="blog-publish-date"
                type="date"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="blog-read-time"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Read Time (Minutes)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setReadTimeMinutes(
                      Math.max(1, Math.ceil(seoAudit.words / 200))
                    )
                  }
                  className="text-[11px] text-cyan-400 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500 rounded"
                >
                  Auto-calc from {seoAudit.words} words
                </button>
              </div>
              <input
                id="blog-read-time"
                type="number"
                value={readTimeMinutes}
                onChange={(e) => setReadTimeMinutes(Number(e.target.value))}
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm"
              />
            </div>
          </div>

          {/* SEO Meta Summary */}
          <div>
            <label
              htmlFor="blog-summary"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
            >
              SEO Meta Description (Summary) <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="blog-summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={2}
              placeholder="150-160 character meta description for Google SERP & OpenGraph..."
              className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm leading-relaxed"
            />
          </div>

          {/* Executive Summary (TL;DR for AI/AEO) */}
          <div>
            <label
              htmlFor="blog-tldr"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2"
            >
              <Sparkles size={13} aria-hidden="true" />
              Executive Summary / TL;DR (150–250 words for AI Citation & Top Summary Box)
            </label>
            <textarea
              id="blog-tldr"
              value={tldr}
              onChange={(e) => setTldr(e.target.value)}
              rows={3}
              placeholder="Direct, citation-ready answer summarizing pricing ranges, timelines, and key ROI takeaways..."
              className="w-full bg-slate-950/70 border border-cyan-500/30 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400 text-sm leading-relaxed"
            />
          </div>

          {/* Author */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800/80">
            <div>
              <label
                htmlFor="blog-author-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Author Name
              </label>
              <input
                id="blog-author-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="blog-author-url"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Author Profile URL
              </label>
              <input
                id="blog-author-url"
                type="text"
                value={authorUrl}
                onChange={(e) => setAuthorUrl(e.target.value)}
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500 text-sm font-mono"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: FEATURED IMAGE */}
        <div className="bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 font-bold text-xs border border-cyan-500/20">
              03
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-100">
              Featured Cover Image
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="relative border-2 border-dashed border-slate-700 hover:border-cyan-400/80 bg-slate-950/50 rounded-2xl p-6 text-center transition group cursor-pointer focus-within:ring-2 focus-within:ring-cyan-500">
                <input
                  id="blog-featured-image-file"
                  type="file"
                  accept="image/*"
                  aria-label="Upload featured image file"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 focus-visible:outline-none"
                />
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="p-3 rounded-full bg-slate-800 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                    {uploadingImage ? (
                      <FaSpinner className="animate-spin text-lg" aria-hidden="true" />
                    ) : (
                      <FaUpload className="text-lg" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-200">
                    {uploadingImage
                      ? "Uploading to Cloudinary..."
                      : "Click or drag image to upload"}
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="blog-image-url"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Or Direct Image URL
                </label>
                <input
                  id="blog-image-url"
                  type="text"
                  value={featuredImageUrl}
                  onChange={(e) => setFeaturedImageUrl(e.target.value)}
                  placeholder="https://res.cloudinary.com/... or /main.png"
                  className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-image-alt"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Image Alt Text (Accessibility & Image SEO)
                </label>
                <input
                  id="blog-image-alt"
                  type="text"
                  value={featuredImageAlt}
                  onChange={(e) => setFeaturedImageAlt(e.target.value)}
                  placeholder="Descriptive alt text including target topic"
                  className="w-full bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Preview
              </label>
              {featuredImageUrl ? (
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
                  <Image
                    src={featuredImageUrl}
                    alt={featuredImageAlt || "Featured preview"}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                    <FaCheckCircle size={12} /> Ready
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-slate-950/60 rounded-2xl flex flex-col items-center justify-center border border-slate-800 text-slate-500 text-xs">
                  No featured image selected
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 4: DYNAMIC BODY BLOCKS */}
        <div className="bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 font-bold text-xs border border-cyan-500/20">
                04
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-100">
                  Article Body Blocks & Contextual Internal Links
                </h2>
                <p className="text-xs text-slate-400">
                  Use <code className="text-cyan-300">[Anchor Text](/blogs/target-slug)</code> inside paragraphs and lists for followable internal links.
                </p>
              </div>
            </div>
          </div>

          {/* Block Controls */}
          <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 flex flex-wrap gap-2" role="toolbar" aria-label="Add content block">
            <button
              type="button"
              onClick={() => addBlock("heading")}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <FaHeading aria-hidden="true" /> + Heading (TOC)
            </button>
            <button
              type="button"
              onClick={() => addBlock("paragraph")}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <FaParagraph aria-hidden="true" /> + Paragraph
            </button>
            <button
              type="button"
              onClick={() => addBlock("list")}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <FaList aria-hidden="true" /> + List / FAQ Schema Block
            </button>
            <button
              type="button"
              onClick={() => addBlock("youtube")}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-red-500 hover:text-white text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <FaYoutube aria-hidden="true" /> + YouTube
            </button>
            <button
              type="button"
              onClick={() => addBlock("instagram")}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-pink-500 hover:text-white text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            >
              <FaInstagram aria-hidden="true" /> + Instagram
            </button>
            <button
              type="button"
              onClick={() => addBlock("pdf")}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-sky-500 hover:text-slate-950 text-slate-200 rounded-xl text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FaFilePdf aria-hidden="true" /> + PDF CTA
            </button>
          </div>

          {/* Blocks List */}
          <div className="space-y-4">
            {bodyBlocks.length === 0 && (
              <div className="text-center py-10 px-4 rounded-2xl bg-slate-950/40 border border-dashed border-slate-800 text-slate-400 text-xs">
                No content blocks yet. Add headings, paragraphs, and FAQ lists above.
              </div>
            )}

            {bodyBlocks.map((block, index) => (
              <div
                key={index}
                className="p-5 bg-slate-950/90 rounded-2xl border border-slate-800 space-y-3"
              >
                <div className="flex justify-between items-center border-b border-slate-800/80 pb-2.5">
                  <span className="text-xs font-bold uppercase text-cyan-400 tracking-wider">
                    Block #{index + 1} &bull; {block.type}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveBlock(index, "up")}
                      disabled={index === 0}
                      aria-label={`Move block ${index + 1} up`}
                      className="p-2 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 rounded-lg disabled:opacity-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    >
                      <FaArrowUp size={11} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(index, "down")}
                      disabled={index === bodyBlocks.length - 1}
                      aria-label={`Move block ${index + 1} down`}
                      className="p-2 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 rounded-lg disabled:opacity-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    >
                      <FaArrowDown size={11} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeBlock(index)}
                      aria-label={`Delete block ${index + 1}`}
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg ml-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      <FaTrash size={11} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {block.type === "heading" && (
                  <div className="flex gap-3">
                    <select
                      value={block.level}
                      onChange={(e) =>
                        updateBlock(index, {
                          ...block,
                          level: Number(e.target.value),
                        })
                      }
                      aria-label={`Block ${index + 1} heading level`}
                      className="bg-slate-900 border border-slate-800 text-cyan-400 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                    >
                      <option value={2}>H2</option>
                      <option value={3}>H3</option>
                      <option value={4}>H4</option>
                    </select>
                    <input
                      type="text"
                      value={block.text}
                      onChange={(e) =>
                        updateBlock(index, { ...block, text: e.target.value })
                      }
                      aria-label={`Block ${index + 1} heading text`}
                      placeholder="Section heading text (auto-indexed in Table of Contents)..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 font-semibold focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                    />
                  </div>
                )}

                {block.type === "paragraph" && (
                  <textarea
                    value={block.text}
                    onChange={(e) =>
                      updateBlock(index, { ...block, text: e.target.value })
                    }
                    rows={4}
                    aria-label={`Block ${index + 1} paragraph text`}
                    placeholder="Write paragraph... Use **bold** for emphasis and [Descriptive Anchor](/blogs/slug) for internal links."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 leading-relaxed focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                )}

                {block.type === "list" && (
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-400">
                      For automatic <code className="text-cyan-300 font-mono">FAQPage</code> schema, format items as:{" "}
                      <span className="font-mono text-cyan-300">
                        **How much does a hospital website cost in India?** A custom hospital portal costs between ₹45,000 and ₹2,50,000.
                      </span>
                    </p>
                    {block.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => {
                            const updatedItems = [...block.items];
                            updatedItems[itemIdx] = e.target.value;
                            updateBlock(index, {
                              ...block,
                              items: updatedItems,
                            });
                          }}
                          aria-label={`Block ${index + 1} FAQ item #${itemIdx + 1}`}
                          placeholder={`Item / FAQ #${itemIdx + 1}`}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updatedItems = block.items.filter(
                              (_, i) => i !== itemIdx
                            );
                            updateBlock(index, {
                              ...block,
                              items: updatedItems,
                            });
                          }}
                          aria-label={`Delete item #${itemIdx + 1} from block ${index + 1}`}
                          className="p-2 text-slate-400 hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded"
                        >
                          <FaTrash size={12} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        updateBlock(index, {
                          ...block,
                          items: [...block.items, ""],
                        })
                      }
                      className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1.5 py-0.5"
                    >
                      <FaPlus size={10} aria-hidden="true" /> Add List / FAQ Item
                    </button>
                  </div>
                )}

                {block.type === "youtube" && (
                  <input
                    type="text"
                    value={block.videoId}
                    onChange={(e) =>
                      updateBlock(index, { ...block, videoId: e.target.value })
                    }
                    aria-label={`Block ${index + 1} YouTube Video ID`}
                    placeholder="YouTube Video ID (e.g. dQw4w9WgXcQ)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm font-mono text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                )}

                {block.type === "instagram" && (
                  <input
                    type="text"
                    value={block.videoId}
                    onChange={(e) =>
                      updateBlock(index, { ...block, videoId: e.target.value })
                    }
                    aria-label={`Block ${index + 1} Instagram Post ID`}
                    placeholder="Instagram Post ID"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm font-mono text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                )}

                {block.type === "pdf" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={block.title}
                      onChange={(e) =>
                        updateBlock(index, { ...block, title: e.target.value })
                      }
                      aria-label={`Block ${index + 1} PDF button label`}
                      placeholder="Button Label (e.g. Download Pricing PDF)"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                    />
                    <input
                      type="text"
                      value={block.url}
                      onChange={(e) =>
                        updateBlock(index, { ...block, url: e.target.value })
                      }
                      aria-label={`Block ${index + 1} PDF download URL`}
                      placeholder="PDF URL"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm font-mono text-slate-100 focus:outline-none focus:border-cyan-500 focus-visible:ring-2 focus-visible:ring-cyan-500"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: REAL-TIME SEO & LINK ARCHITECTURE VALIDATION */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
            <Link2 size={16} className="text-cyan-400" />
            Pre-Flight SEO & Hub Link Audit (Advisory Warnings)
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div
              className={`p-3.5 rounded-xl border ${
                seoAudit.isOrphanRisk
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              }`}
            >
              <p className="font-bold">
                In-Body Internal Links: {seoAudit.internalLinksCount} / 3+ target
              </p>
              <p className="mt-1 opacity-80">
                {seoAudit.isOrphanRisk
                  ? "Warning: Add at least 3 contextual [Anchor](/blogs/slug) links in paragraphs."
                  : "Great! Meets the 3+ contextual internal link target."}
              </p>
            </div>

            <div
              className={`p-3.5 rounded-xl border ${
                !seoAudit.hasLinkToParentPillar
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              }`}
            >
              <p className="font-bold">Parent Pillar Link Check</p>
              <p className="mt-1 opacity-80">
                {contentType === "supporting"
                  ? seoAudit.hasLinkToParentPillar
                    ? `Links up to /blogs/${pillarSlug} in body + automatic top banner.`
                    : `Tip: Add an in-body link to [/blogs/${pillarSlug || "..."}] in your first 200 words.`
                  : "Not required for Pillar / Standalone roles."}
              </p>
            </div>

            <div
              className={`p-3.5 rounded-xl border ${
                seoAudit.words < seoAudit.targetMinWords
                  ? "bg-slate-950 border-slate-800 text-slate-300"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              }`}
            >
              <p className="font-bold">
                Word Count: {seoAudit.words} words
              </p>
              <p className="mt-1 opacity-80">
                Target for {contentType}: {seoAudit.targetMinWords}+ words.
              </p>
            </div>
          </div>

          {seoAudit.genericAnchors.length > 0 && (
            <p className="text-xs text-amber-400 flex items-center gap-1.5">
              <AlertTriangle size={14} />
              Generic anchor text detected ({seoAudit.genericAnchors.join(", ")}). Use descriptive keyword anchors instead.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

