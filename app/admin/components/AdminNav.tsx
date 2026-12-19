"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  ExternalLink,
  Layers,
  LogOut,
  Loader2,
  Edit3,
  WandSparkles,
} from "lucide-react";

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const navItems = [
    {
      label: "All Posts",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      label: "Create Post",
      href: "/admin/create-post",
      icon: PlusCircle,
      active: pathname === "/admin/create-post",
    },
    {
      label: "Auto Blog",
      href: "/admin/auto-blog",
      icon: WandSparkles,
      active: pathname === "/admin/auto-blog",
    },
    ...(pathname.startsWith("/admin/edit-post")
      ? [
          {
            label: "Edit Post",
            href: pathname,
            icon: Edit3,
            active: true,
          },
        ]
      : []),
  ];

  const handleLogout = async () => {
    if (!confirm("Are you sure you want to log out of Admin?")) return;
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-16 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-sm font-extrabold tracking-tight text-white"
          >
            <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/15 p-1.5 text-cyan-400">
              <Layers size={16} />
            </span>
            <span>WebContractor</span>
            <span className="rounded-full border border-purple-500/30 bg-purple-500/15 px-2 py-0.5 text-xs font-semibold text-purple-300">
              Blog Admin
            </span>
          </Link>

          <nav className="flex items-center gap-1" aria-label="Admin navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    item.active
                      ? "border border-cyan-500/30 bg-cyan-500/15 text-cyan-300"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  <Icon size={14} aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/blogs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live Blog (opens in a new tab)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-700 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <span>Live Blog</span>
            <ExternalLink size={13} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            aria-label="Sign out of admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900/80 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-red-900/60 hover:bg-red-950/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50"
            title="Sign out of admin"
          >
            {loggingOut ? (
              <Loader2 size={13} className="animate-spin text-neutral-400" aria-hidden="true" />
            ) : (
              <LogOut size={13} aria-hidden="true" />
            )}
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
