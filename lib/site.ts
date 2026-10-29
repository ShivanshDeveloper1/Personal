// lib/site.ts
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://webcontractor.in"
).replace(/\/$/, "");

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
