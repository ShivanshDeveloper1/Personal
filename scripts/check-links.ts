/**
 * Internal Link & Topical Cluster Health Auditor (scripts/check-links.ts)
 *
 * Audits all blog posts in the MongoDB "Portfolio" collection against our Phase 1A/1B
 * Pillar & Cluster Content Architecture targets:
 *  1. Orphan detection: flags posts with < 3 incoming internal links (in-body + relatedSlugs/pillarSlug)
 *  2. Outbound internal links: flags posts with < 3 outbound internal links in body
 *  3. Hub-Spoke reciprocity: verifies every supporting (cluster) article links to its parent pillarSlug
 *  4. Broken internal links: flags any /blogs/[slug] link pointing to a non-existent slug
 *  5. Anchor text over-optimization: warns if > 40% of incoming anchors to a target slug are identical
 *  6. Keyword cannibalization: flags duplicate primaryKeyword across multiple posts
 *
 * Usage:
 *   npx tsx scripts/check-links.ts
 */

import connectDB from "../lib/db";
import { Blog } from "../models/Blog";

interface ExtractedLink {
  targetSlug: string;
  anchorText: string;
}

function normalizeBlogSlugFromUrl(url: string): string | null {
  const trimmed = url.trim();
  const match = trimmed.match(/(?:https?:\/\/[^/]+)?\/blogs\/([^/?#]+)/i);
  if (!match || !match[1]) return null;
  return decodeURIComponent(match[1]).toLowerCase();
}

function extractBodyBlogLinks(body: any[]): ExtractedLink[] {
  const results: ExtractedLink[] = [];
  if (!Array.isArray(body)) return results;

  const mdRegex = /\[([^\]]+)\]\(([^)]+)\)/g;

  const scanText = (text?: string) => {
    if (!text || typeof text !== "string") return;
    let m: RegExpExecArray | null;
    while ((m = mdRegex.exec(text)) !== null) {
      const slug = normalizeBlogSlugFromUrl(m[2]);
      if (slug) {
        results.push({
          targetSlug: slug,
          anchorText: m[1].trim().toLowerCase(),
        });
      }
    }
  };

  for (const block of body) {
    if (!block || typeof block !== "object") continue;
    if (block.type === "link" && block.url) {
      const slug = normalizeBlogSlugFromUrl(String(block.url));
      if (slug) {
        results.push({
          targetSlug: slug,
          anchorText: String(block.text || slug).trim().toLowerCase(),
        });
      }
    }
    scanText(block.text);
    scanText(block.content);
    if (Array.isArray(block.items)) {
      block.items.forEach((item: any) => scanText(String(item)));
    }
    if (Array.isArray(block.content)) {
      results.push(...extractBodyBlogLinks(block.content));
    }
  }

  return results;
}

async function runAudit() {
  console.log("==========================================================");
  console.log("  WEBCONTRACTOR.IN — BLOG CLUSTER & LINK HEALTH AUDIT");
  console.log("==========================================================\n");

  await connectDB();
  const docs = await Blog.listAll();

  if (!docs || docs.length === 0) {
    console.log("No blog posts found in collection.");
    process.exit(0);
  }

  const slugSet = new Set<string>();
  const incomingLinks = new Map<string, { from: string; anchor: string }[]>();
  const keywordOwners = new Map<string, string[]>();

  for (const doc of docs) {
    const slug = (doc.post?.metadata?.slug || "").trim().toLowerCase();
    if (slug) {
      slugSet.add(slug);
      incomingLinks.set(slug, []);
    }
    const kw = (doc.post?.metadata?.primaryKeyword || "").trim().toLowerCase();
    if (kw && slug) {
      const existing = keywordOwners.get(kw) || [];
      existing.push(slug);
      keywordOwners.set(kw, existing);
    }
  }

  const brokenLinks: { sourceSlug: string; targetSlug: string }[] = [];
  const outboundWarnings: string[] = [];
  const spokeWarnings: string[] = [];

  // Pass 1: Inspect each post's outbound links & metadata links
  for (const doc of docs) {
    const meta = doc.post?.metadata;
    if (!meta?.slug) continue;
    const sourceSlug = meta.slug.trim().toLowerCase();
    const role = meta.contentType || "standalone";
    const bodyLinks = extractBodyBlogLinks(doc.post?.body || []);

    if (bodyLinks.length < 3) {
      outboundWarnings.push(
        `[${sourceSlug}] (${role}) has only ${bodyLinks.length}/3+ in-body internal links.`
      );
    }

    if (role === "supporting") {
      const parentSlug = (meta.pillarSlug || "").trim().toLowerCase();
      if (!parentSlug) {
        spokeWarnings.push(
          `[${sourceSlug}] is a Cluster Spoke ("supporting") but has no pillarSlug assigned.`
        );
      } else {
        if (!slugSet.has(parentSlug)) {
          spokeWarnings.push(
            `[${sourceSlug}] references non-existent pillarSlug "${parentSlug}".`
          );
        }
        const linksToParent = bodyLinks.some(
          (l) => l.targetSlug === parentSlug
        );
        if (!linksToParent) {
          spokeWarnings.push(
            `[${sourceSlug}] does not include an in-body link back to its parent pillar "/blogs/${parentSlug}".`
          );
        }
      }
    }

    for (const link of bodyLinks) {
      if (!slugSet.has(link.targetSlug)) {
        brokenLinks.push({ sourceSlug, targetSlug: link.targetSlug });
      } else if (link.targetSlug !== sourceSlug) {
        incomingLinks.get(link.targetSlug)?.push({
          from: sourceSlug,
          anchor: link.anchorText,
        });
      }
    }

    // Also count relatedSlugs as structural incoming links
    if (Array.isArray(meta.relatedSlugs)) {
      for (const rel of meta.relatedSlugs) {
        const cleanRel = String(rel).trim().toLowerCase();
        if (slugSet.has(cleanRel) && cleanRel !== sourceSlug) {
          incomingLinks.get(cleanRel)?.push({
            from: sourceSlug,
            anchor: "[relatedSlugs]",
          });
        }
      }
    }
  }

  // Pass 2: Check incoming link counts (Orphans) & Anchor diversity (>40% identical)
  const orphanWarnings: string[] = [];
  const anchorWarnings: string[] = [];

  for (const [slug, inbound] of incomingLinks.entries()) {
    const uniqueSenders = new Set(inbound.map((i) => i.from));
    if (uniqueSenders.size < 3) {
      orphanWarnings.push(
        `[${slug}] has only ${uniqueSenders.size}/3+ incoming internal links.`
      );
    }

    const bodyAnchors = inbound
      .map((i) => i.anchor)
      .filter((a) => a !== "[relatedSlugs]");
    if (bodyAnchors.length >= 4) {
      const counts = new Map<string, number>();
      for (const a of bodyAnchors) {
        counts.set(a, (counts.get(a) || 0) + 1);
      }
      for (const [anchor, count] of counts.entries()) {
        const ratio = count / bodyAnchors.length;
        if (ratio > 0.4) {
          anchorWarnings.push(
            `[${slug}] has ${Math.round(ratio * 100)}% identical incoming anchor "${anchor}" (${count}/${bodyAnchors.length}). Target is <= 40%.`
          );
        }
      }
    }
  }

  // Report Summary
  console.log(`Total Articles Audited: ${docs.length}\n`);

  console.log(`--- 1. Keyword Cannibalization Check ---`);
  let cannibalCount = 0;
  for (const [kw, slugs] of keywordOwners.entries()) {
    if (slugs.length > 1) {
      cannibalCount++;
      console.log(`  ⚠️  Duplicate keyword "${kw}" used by: ${slugs.join(", ")}`);
    }
  }
  if (cannibalCount === 0) console.log("  ✅ No duplicate primary keywords found.\n");
  else console.log("");

  console.log(`--- 2. Hub-Spoke Architecture Integrity (${spokeWarnings.length}) ---`);
  if (spokeWarnings.length === 0) {
    console.log("  ✅ All cluster spokes properly reference and link to their parent pillar.\n");
  } else {
    spokeWarnings.forEach((w) => console.log(`  ⚠️  ${w}`));
    console.log("");
  }

  console.log(`--- 3. Broken Internal /blogs/ Links (${brokenLinks.length}) ---`);
  if (brokenLinks.length === 0) {
    console.log("  ✅ Zero broken internal blog links.\n");
  } else {
    brokenLinks.forEach((b) =>
      console.log(`  ❌ [${b.sourceSlug}] links to missing slug "/blogs/${b.targetSlug}"`)
    );
    console.log("");
  }

  console.log(`--- 4. Outbound Internal Link Density (${outboundWarnings.length}) ---`);
  if (outboundWarnings.length === 0) {
    console.log("  ✅ All articles meet the 3+ outbound internal link target.\n");
  } else {
    outboundWarnings.forEach((w) => console.log(`  ⚠️  ${w}`));
    console.log("");
  }

  console.log(`--- 5. Orphan / Low Inbound Link Detection (${orphanWarnings.length}) ---`);
  if (orphanWarnings.length === 0) {
    console.log("  ✅ Zero orphan articles (all have 3+ incoming links).\n");
  } else {
    orphanWarnings.forEach((w) => console.log(`  ⚠️  ${w}`));
    console.log("");
  }

  console.log(`--- 6. Anchor Text Diversity (${anchorWarnings.length}) ---`);
  if (anchorWarnings.length === 0) {
    console.log("  ✅ All incoming anchor distributions are healthy (<= 40% exact repeat).\n");
  } else {
    anchorWarnings.forEach((w) => console.log(`  ⚠️  ${w}`));
    console.log("");
  }

  process.exit(0);
}

runAudit().catch((err) => {
  console.error("Audit failed:", err);
  process.exit(1);
});
