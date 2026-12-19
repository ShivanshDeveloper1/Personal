"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Loader2, WandSparkles } from "lucide-react";
import AdminNav from "../components/AdminNav";

const HANDOFF_KEY = "personal-blog-ai-handoff";

type ContentBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

type GeneratedBlog = {
  post: {
    metadata: {
      slug: string;
      title: string;
      primaryKeyword?: string;
      contentType: "pillar" | "supporting" | "standalone";
      pillarSlug: string | null;
      relatedSlugs: string[];
      tldr: string;
      category: string;
      tags: string[];
      publishDate: string;
      readTimeMinutes: number;
      featuredImage: null;
      summary: string;
      author: { name: string; url: string };
    };
    body: ContentBlock[];
  };
};

export default function AutoBlogPage() {
  const router = useRouter();
  const [ideas, setIdeas] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [provider, setProvider] = useState<"gemini" | "deepseek" | null>(null);
  const [generated, setGenerated] = useState<GeneratedBlog | null>(null);

  async function generateContent() {
    const rawIdeas = ideas.trim();
    if (!rawIdeas) {
      setError("Enter a few ideas before generating content.");
      return;
    }

    setLoading(true);
    setError("");
    setGenerated(null);
    setProvider(null);

    try {
      const response = await fetch("/api/admin/auto-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawIdeas }),
      });
      const data = await response.json();

      if (!response.ok || !data.success || !data.blog) {
        throw new Error(data.message || "Blog generation failed.");
      }

      setGenerated(data.blog);
      setProvider(data.provider || null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Blog generation failed.");
    } finally {
      setLoading(false);
    }
  }

  function openInCreatePost() {
    if (!generated) return;

    try {
      sessionStorage.setItem(
        HANDOFF_KEY,
        JSON.stringify({
          expiresAt: Date.now() + 30 * 60 * 1000,
          blog: generated,
        })
      );
      router.push("/admin/create-post");
    } catch {
      setError("The generated content could not be handed to the create-post form.");
    }
  }

  const metadata = generated?.post.metadata;
  const body = generated?.post.body || [];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <AdminNav />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-6 border-b border-slate-800 pb-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-cyan-400">
              <WandSparkles size={18} aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">Auto Blog</span>
            </div>
            <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Turn rough ideas into a publish-ready draft.
            </h1>
          </div>
          {provider && (
            <div className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 sm:block">
              Generated with {provider === "gemini" ? "Gemini" : "DeepSeek"}
            </div>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(280px,0.38fr)_minmax(0,0.62fr)]">
          <section className="h-fit rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
            <label htmlFor="raw-ideas" className="mb-3 block text-sm font-bold text-slate-200">
              Raw ideas
            </label>
            <textarea
              id="raw-ideas"
              value={ideas}
              onChange={(event) => setIdeas(event.target.value)}
              maxLength={20000}
              rows={15}
              placeholder="Today I worked on a website redesign. I improved the homepage, added new service sections, and optimized the experience..."
              className="w-full resize-y rounded-xl border border-slate-700 bg-neutral-950 px-4 py-3 text-sm leading-7 text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
            />
            <div className="mt-2 text-right text-xs text-slate-500">{ideas.length.toLocaleString()} / 20,000</div>

            {error && (
              <div role="alert" className="mt-4 flex gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
                <AlertTriangle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={generateContent}
              disabled={loading || !ideas.trim()}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                  Generating content
                </>
              ) : (
                <>
                  <WandSparkles size={17} aria-hidden="true" />
                  Generate Content
                </>
              )}
            </button>
          </section>

          <section className="min-h-[480px] rounded-2xl border border-slate-800 bg-[#0a0f1c]">
            {!generated ? (
              <div className="flex min-h-[480px] items-center justify-center px-8 text-center">
                <div className="max-w-sm">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-400">
                    <WandSparkles size={20} aria-hidden="true" />
                  </div>
                  <h2 className="font-bold text-slate-200">Preview appears here</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Nothing will be saved or published until you review it in the existing create-post form.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-8">
                <div className="mb-6 flex flex-col gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-400">
                      <CheckCircle2 size={15} aria-hidden="true" />
                      Generated successfully
                      {provider && ` · ${provider === "gemini" ? "Gemini" : "DeepSeek"}`}
                    </div>
                    <h2 className="text-xl font-extrabold text-white sm:text-2xl">{metadata?.title}</h2>
                    {metadata?.primaryKeyword && (
                      <p className="mt-2 font-mono text-xs text-cyan-400">/{metadata.slug}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={openInCreatePost}
                    className="shrink-0 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/15"
                  >
                    Continue Editing
                  </button>
                </div>

                {metadata?.summary && (
                  <p className="mb-6 border-l-2 border-cyan-500 pl-4 text-sm leading-7 text-slate-300">
                    {metadata.summary}
                  </p>
                )}

                <article className="space-y-5">
                  {body.map((block, index) => {
                    if (block.type === "heading") {
                      const HeadingTag = block.level === 1 ? "h1" : block.level === 2 ? "h2" : "h3";
                      return (
                        <HeadingTag
                          key={`${block.type}-${index}`}
                          className={
                            block.level === 1
                              ? "text-2xl font-extrabold text-white"
                              : block.level === 2
                                ? "text-xl font-bold text-slate-100"
                                : "text-lg font-bold text-slate-200"
                          }
                        >
                          {block.text}
                        </HeadingTag>
                      );
                    }
                    if (block.type === "list") {
                      return (
                        <ul key={`${block.type}-${index}`} className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300">
                          {block.items.map((item, itemIndex) => (
                            <li key={itemIndex}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={`${block.type}-${index}`} className="text-sm leading-7 text-slate-300">
                        {block.text}
                      </p>
                    );
                  })}
                </article>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
