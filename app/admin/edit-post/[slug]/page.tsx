"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import AdminNav from "../../components/AdminNav";
import BlogForm from "../../components/BlogForm";

export default function EditPostPage() {
  const params = useParams<{ slug: string }>();
  const rawSlug = Array.isArray(params?.slug) ? params.slug[0] : (params?.slug || "");
  const slug = decodeURIComponent(rawSlug);

  const [postData, setPostData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!slug) return;

    let active = true;
    const loadPost = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `/api/blogs/${encodeURIComponent(slug)}?fresh=1`,
          { cache: "no-store" }
        );
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err?.message || err?.error || "Failed to load blog post");
        }
        const data = await res.json();
        if (active) {
          const post = data?.doc || data?.blog || data;
          setPostData(post);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load article"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPost();
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* <AdminNav /> */}

      {loading ? (
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-indigo-400" />
          <p className="mt-4 text-sm text-neutral-400">
            Loading article <span className="font-mono text-white">{slug}</span>
            ...
          </p>
        </div>
      ) : error || !postData ? (
        <div className="mx-auto max-w-2xl px-4 py-16">
          <div className="rounded-2xl border border-red-500/40 bg-red-950/20 p-6 text-center">
            <h1 className="text-lg font-bold text-white">
              Could not load article
            </h1>
            <p className="mt-2 text-sm text-red-200">
              {error || `No post found with slug "${slug}"`}
            </p>
            <Link
              href="/admin"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-neutral-800 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Posts Table
            </Link>
          </div>
        </div>
      ) : (
        <BlogForm key={slug} mode="edit" initialPost={postData} originalSlug={slug} />
      )}
    </div>
  );
}

