## Project overview

Refactor the existing AI Video Automation service into the `/service/ai-video-automation` route hierarchy. Preserve existing Claude + CapCut content and component behavior while adding reusable service data and clearly marked dummy subpage content.

## Decisions log

- 2026-12-02: Stage 1 confirmed that the current implementation lives under `app/service/ai-video-automation/`.
- 2026-12-02: Stage 1 confirmed the existing data source at `data/AI Automation/content.tsx`.
- 2026-12-02: Stage 1 confirmed that no `app/service/` route currently exists.
- 2026-12-02: Stage 2 approved extending the existing data shape without changing existing Claude + CapCut content.
- 2026-12-02: Stage 2 approved moving the content source to `data/ai-automation/content.tsx`.
- 2026-12-02: Stage 2 approved using `app/service/ai-video-automation/(components)/` for the migrated components.

## Content architecture

- Main route: `/service/ai-video-automation`
- CapCut route: `/service/ai-video-automation/capcut-automation`
- Automated editing route: `/service/ai-video-automation/automated-video-editing`
- AI reels route: `/service/ai-video-automation/ai-reels-automation`
- Podcast shorts route: `/service/ai-video-automation/podcast-to-shorts`
- YouTube automation route: `/service/ai-video-automation/youtube-video-automation`
- AI B-roll route: `/service/ai-video-automation/ai-broll-automation`

## Phase status

- Stage 1: complete — folder and file review without implementation changes.
- Stage 2: complete — reusable schema and migration decisions approved.
- Stage 3: stopped before implementation — user declined further SEO skill-file inspection before route work.
- Stage 4: pending.
- Stage 5: pending.

## Files touched

- `AGENTS.md`
- `AGENTS_PLAN.md`

## Open questions

- Should the existing content file remain at `data/AI Automation/content.tsx`, or should it be renamed/moved to `data/ai-automation/content.tsx`?
- Which existing navigation or sitemap references need to be updated after route migration?
- Is an `(components)` route group preferred for migrated AI Video Automation components?

## Handoff notes for the next phase

## Stage 3 completion

- Migrated the AI Video Automation implementation to `app/service/ai-video-automation/`.
- Added `app/service/page.tsx`.
- Added the `(components)` route group with the existing client components and a shared dummy subpage component.
- Migrated Claude + CapCut content and page to `/service/ai-video-automation/capcut-automation`.
- Moved centralized AI Automation data to `data/ai-automation/content.tsx`.
- Deleted the old `app/service/ai-video-automation/` route and component files.
- Deleted the old `data/AI Automation/content.tsx` file after preserving and extending the content.
- Updated Navbar and sitemap references to the new public URLs.

## Stage 4 completion

- Added the SEO-focused main AI Video Automation landing page.
- Added six subservice routes, including the live Claude + CapCut page and five dummy subpages.
- Added breadcrumbs and internal links.
- Marked dummy subpages with visible planning labels and `noindex` metadata.

## Stage 5 verification

- `npm run build` passed and generated all seven required public routes.
- No old `/service/ai-video-automation` or `claude-capcut` references remain in `app/` or `data/`.
- The focused TypeScript diagnostic check returned no errors in changed AI route/data files.
- The full `npx tsc --noEmit` run remains blocked by existing `.next` and unrelated API-route diagnostics.
- Git status confirms Social Media and Web Development implementation files were not modified.

## Handoff notes for the next phase

## Stage 2 schema proposal

- Preserve `data/AI Automation/content.tsx` initially unless the user approves a file move.
- Extend the existing `AIAutomationService` shape with optional SEO and conversion fields rather than creating a second data system.
- Proposed fields:
  - `title`
  - `slug`
  - `status`
  - `description`
  - `primaryKeyword`
  - `secondaryKeywords`
  - `keywordClusters`
  - `metadataTitle`
  - `metadataDescription`
  - `h1`
  - `h2Sections`
  - `h3Subsections`
  - `hero`
  - `problems`
  - `solutions`
  - `features`
  - `benefits`
  - `process`
  - `useCases`
  - `targetAudience`
  - `faqs`
  - `internalLinks`
  - `ctas`
  - `breadcrumbs`
  - `relatedServices`
- Keep existing fields such as `name`, `cardTitle`, `cardDescription`, `intro`, `sections`, `videoUrl`, and `ctas` only when they remain useful or are mapped into compatible fields.
- Mark every non-Claude record with `status: "dummy"`.
- Keep the Claude + CapCut record as the only actual existing content record.

## Stage 6 completion

- Fixed service-card links to use each service record's existing `slug`.
- Added `app/service/ai-video-automation/[slug]/page.tsx`, reusing the existing shared subpage component for data slugs without a static route.
- Preserved all existing service slugs, content, design, SEO metadata, and static routes.
- Files changed: `app/service/ai-video-automation/page.tsx`, `app/service/ai-video-automation/[slug]/page.tsx`, and `AGENTS_PLAN.md`.
- Verification: `npm run build` passed. Production HTTP checks confirmed all seven existing slugs render their own expected heading, all seven card links are present, and an unknown slug returns 404.
- Open questions for this routing fix: none.

## Handoff notes for the next phase

## Stage 7 completion

- Consolidated the AI Video Automation routes and `/service` index under `app/service/`; preserved Web Development and Social Media Service routes unchanged.
- Moved the three AI automation components to `app/components/` and updated only their route imports.
- Added rewrites in `next.config.ts` so existing `/service` URLs continue to resolve without browser redirects.
- Kept `app/sitemap.ts` unchanged: its service entries already use the public canonical URLs, and the five noindex subpages remain excluded.
- No service data, page copy, metadata, canonical values, JSON-LD, or internal links were changed.
- Verification: `npm run build` passed on Next.js 15.1.9. Production checks returned 200 for the existing service URLs, preserved their canonical/robots metadata and JSON-LD, returned 404 for an unknown AI slug, confirmed the rewrites do not redirect, and confirmed sitemap coverage for indexable service URLs only.
- Files moved: `app/service/page.tsx`; the AI automation parent, `[slug]`, and six named route pages; and the three AI automation components.
- Files modified: `next.config.ts` and component imports in the moved AI route files. `app/sitemap.ts` required no change.
- Open questions: none.

## Stage 8 completion

- Removed only the `/service` to `/service` rewrite rules from `next.config.ts`; left the existing `/resume` redirect and all other configuration intact.
- Verified `/service/ai-video-automation` responds with HTTP 200 and no redirect. `/service/ai-video-automation` now responds with HTTP 404.
- Inspected but did not modify `app/sitemap.ts` as requested. It still lists `/service`, `/service/ai-video-automation`, and `/service/ai-video-automation/capcut-automation`; these plural URLs are no longer routed and therefore need sitemap attention if that is desired.
- Verification: `npm run build` passed on Next.js 15.1.9; direct-route production request returned 200 without a redirect.
- Files modified: `next.config.ts` and `AGENTS_PLAN.md`. No other files changed in this phase.

## Stage 9 completion

- Reworked only the Saharanpur Charitable Hospital project data and project-detail rendering.
- Expanded the hospital case study into a developer-focused introduction, project overview, deliverables, healthcare SEO, technology and FAQ content.
- Added data types for optional project-specific social-media content and Instagram Reel items.
- Added official Instagram embed rendering to the shared ProjectDetailClient only when a valid Reel/Post URL exists for the hospital project.
- Kept the social-media section hidden because the user requested to use placeholders for now and no real Reel URL was supplied.
- Updated the hospital-specific CTA copy while preserving the existing shared component behavior for unrelated projects.
- Planned facts that require confirmation remain absent or clearly qualified: exact hospital address details, five-doctor count, GBP review count, local competitors and MongoDB usage.
- Files modified: `types/index.ts`, `contents/projects.ts`, `app/components/(project)/ProjectDetailClient.tsx`, and `AGENTS_PLAN.md`.