"use client";

import React, { useEffect, useState } from "react";
import AdminNav from "../components/AdminNav";
import BlogForm from "../components/BlogForm";

const HANDOFF_KEY = "personal-blog-ai-handoff";

export default function CreatePostPage() {
  const [initialPost, setInitialPost] = useState<any | null>(null);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(HANDOFF_KEY);
      if (!stored) return;

      const envelope = JSON.parse(stored) as {
        expiresAt?: number;
        blog?: any;
      };
      sessionStorage.removeItem(HANDOFF_KEY);

      if (
        envelope.expiresAt &&
        envelope.expiresAt < Date.now()
      ) {
        return;
      }

      if (
        envelope.blog?.post?.metadata &&
        Array.isArray(envelope.blog.post.body)
      ) {
        setInitialPost(envelope.blog);
      }
    } catch {
      sessionStorage.removeItem(HANDOFF_KEY);
    }
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <AdminNav />
      <BlogForm key={initialPost ? "handoff-ready" : "empty"} mode="create" initialPost={initialPost} />
    </div>
  );
}
