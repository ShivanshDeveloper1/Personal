"use client";

import React from "react";
import AdminNav from "../components/AdminNav";
import BlogForm from "../components/BlogForm";

export default function CreatePostPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <AdminNav />
      <BlogForm mode="create" />
    </div>
  );
}
