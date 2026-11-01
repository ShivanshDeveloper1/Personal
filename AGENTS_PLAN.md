# Project Overview
This project is an existing Next.js 15 App Router portfolio and business site for Shivansh Singh (`webcontractor.in`), featuring services, case studies, locations, and a MongoDB-backed blog system. The objective is to evaluate, plan, and evolve the blog into a high-authority, SEO/AEO-optimized Pillar & Cluster content system while maintaining existing design harmony and preserving authentication and operational stability.

---

# Decisions Log
- **2026-11-01 (Phase 0 - Audit)**: Conducted read-only audit of existing blog pages, components, data model, API routes, SEO implementation, and admin protection.
- **2026-11-01 (Phase 0 - Audit)**: Identified that core pillar/cluster schema fields (`contentType`, `pillarSlug`, `relatedSlugs`) and query methods (`getRelatedBundle`) already partially exist in `models/Blog.ts`, but are completely disconnected from the Admin UI (`/admin/create-post`), lack edit capabilities, have incomplete SEO canonicals, omit blog posts from `sitemap.ts`, and lack authentication protection.
- **2026-11-01 (Phase 1A - Pillar Architecture)**:
  - **URL Structure**: Keep flat `/blogs/[slug]` for all content types to preserve existing indexed URLs and avoid redirect chains. Hierarchy will be communicated via visual Breadcrumbs, `BreadcrumbList` JSON-LD schema, and internal hub linking.
  - **Database Naming & Compatibility**: Keep `contentType` enum as `["pillar", "supporting", "standalone"]` in MongoDB for 100% backwards compatibility with `"Portfolio"` collection, while labeling `"supporting"` as **"Cluster Article (Spoke)"** in the Admin UI.
  - **Cluster Sizing**: Target **8–12 cluster articles per pillar** (raise pillar cluster query limit to 12 on Pillar pages so the complete hub is displayed; show up to 5 sibling clusters in the sidebar on Cluster pages).
  - **Schema & Pruning Philosophy**: Keep the Mongoose schema minimal (`tldr` optional field added for AI/AEO citation summary; leverage existing `updatedAt` for freshness signals; handle pruning by deleting posts directly via `DELETE /api/blogs`).
  - **Author & Copy Defaults**: Standardize default author to `Shivansh Singh` (`https://webcontractor.in/about`) and default category to `"Website Cost & ROI"`, removing leaked real-estate strings.
- **2026-11-01 (Phase 1B - SEO Cluster Planning)**:
  - **3 Distinct Industry Pillars**: Rather than a single generic cost hub, build 3 distinct high-converting commercial pillars tailored to high-value verticals in India in English:
    1. **Healthcare & Hospital Web Development in India**
    2. **E-commerce Web Development in India**
    3. **Education & EdTech Web Development in India**
  - **100% Commercial / Transactional Intent**: All cluster keywords focus strictly on development cost, pricing calculators, hiring freelance vs agency, custom Next.js vs CMS, payment gateways, and ROI in India.
  - **Automated Link Checker & Orphan Detection**: Implement a standalone TypeScript script (`scripts/check-links.ts`) that verifies the bidirectional link matrix, ensures every post has >= 3 inbound links, flags orphan articles (<3 incoming links), and checks anchor text diversity.
  - **Strict Cannibalization Prevention**: Add `primaryKeyword: { type: String, unique: true, sparse: true, index: true }` to `models/Blog.ts` and enforce uniqueness on publishing/editing.
- **2026-11-01 (Phase 2 - Technical SEO, Sitemap & Schema Implementation)**:
  - **Dynamic Sitemap Integration (`app/sitemap.ts`)**: Made `sitemap()` an async function that queries MongoDB via `Blog.getSitemapData()` to dynamically discover and include all published blog posts (`/blogs/[slug]`) with appropriate priorities (0.9 for pillars, 0.8 for clusters) and `lastModified` timestamps.
  - **Dynamic Blog Post Metadata & Canonicals (`app/blogs/[slug]/page.tsx`)**: Fixed missing self-referencing canonical tag (`alternates: { canonical: `${SITE_URL}/blogs/${decodedSlug}` }`), OpenGraph article properties (`publishedTime`, `modifiedTime`, `section`, `tags`), and Twitter card metadata. Removed legacy `"Saharanpur Real Estate"` keyword fallback.
  - **Server-Rendered JSON-LD Graph (`app/blogs/[slug]/page.tsx`)**: Replaced inappropriate `NewsArticle` schema with Google-recommended `BlogPosting` schema. Added hierarchy-aware `BreadcrumbList` linking up to parent pillar (for cluster posts). Added strict `FAQPage` schema generator that only emits markup when genuine questions and answers are present in the post body.
  - **Blog Index Metadata & Schema (`app/blogs/page.tsx`)**: Added `alternates: { canonical: `${SITE_URL}/blogs` }`, OpenGraph, Twitter card, and server-rendered `CollectionPage` + `BreadcrumbList` JSON-LD schema.
  - **Data Model Stabilization (`models/Blog.ts`)**: Added `primaryKeyword`, `tldr`, standardized author default to `Shivansh Singh` (`https://webcontractor.in/about`), updated `CARD_PROJECTION` with `contentType` and `pillarSlug`, and updated `Blog.getRelatedBundle` limits (up to 12 clusters on Pillar pages, 5 on Cluster pages).
  - **API Stabilization (`app/api/blogs/route.ts`)**: Fixed undefined `connectDB()` bug in `DELETE` handler to use `dbConnect()`, and added TypeScript parameter typing.
- **2026-11-01 (Phase 3 - Frontend Pillar/Cluster UX & Components)**:
  - **Streamlined Blog Listing (`app/blogs/page.tsx`, `Featured.tsx`)**: Removed redundant `Home.tsx` hero. Integrated a high-impact header and interactive Category Filter Tabs (`All Posts`, `Pillar Guides`, `Healthcare`, `E-commerce`, `Education`) with client-side filtering and distinct "Pillar Guide" badge accents.
  - **Visual Breadcrumbs (`BlogClientWrapper.tsx`)**: Added top breadcrumb navigation that dynamically displays the parent pillar guide for cluster pieces (`Home › Blog › [Pillar Title] › [Article Title]`).
  - **AEO / Citation TL;DR Box (`BlogClientWrapper.tsx`)**: Added executive summary box right under the hero for AI and search engine citation extraction.
  - **Early Bottom-Up Pillar Banner (`BlogClientWrapper.tsx`)**: Added early callout box for cluster articles linking UP to the parent master guide.
  - **Table of Contents & Anchor Navigation (`BlogClientWrapper.tsx`)**: Extracted all H2/H3 headings, attached slugified `id`s with `scroll-mt-28`, and rendered a sticky sidebar Table of Contents with jump links.
  - **Pillar Hub Index (`BlogClientWrapper.tsx`)**: Rendered "Chapters in This Topic Hub" full-width grid on Pillar pages displaying all child cluster cards.
  - **Followable Internal Link Parser (`BlogClientWrapper.tsx`)**: Updated markdown link parser to output standard internal Next.js links in the same tab (no `target="_blank"`), preserving PageRank flow. Fixed top-level runtime bug on line 137.
- **2026-11-01 (Phase 4 - Admin Dashboard, Create/Edit Workflow, APIs & Link Checker)**:
  - **Admin Dashboard (`app/admin/page.tsx`)**: Built central Posts Table dashboard at `/admin` with KPI metric cards (Total Articles, Pillar Guides, Cluster Spokes, Standalone Posts, SEO/Link Warnings), search (title, slug, primaryKeyword, pillarSlug), role filter pills, category dropdown, pagination, and Edit / Live View / Delete confirmation modal.
  - **Admin Navigation (`app/admin/components/AdminNav.tsx`)**: Built shared sticky navigation bar linking `/admin` (All Posts), `/admin/create-post` (Create Post), and `/blogs` (Live Blog).
  - **Shared Create/Edit Blog Form (`app/admin/components/BlogForm.tsx`)**: Built unified form supporting both `create` (`/admin/create-post`) and `edit` (`/admin/edit-post/[slug]`) modes with Content Architecture Role selector (`pillar`, `supporting` labeled "Cluster Article (Spoke)", `standalone`), dynamic Parent Pillar dropdown (`pillarSlug`), `relatedSlugs` multi-select picker (up to 3), live `primaryKeyword` cannibalization check, TL;DR Executive Summary (`tldr`) with word counter, category presets, Cloudinary image upload, dynamic content blocks, and real-time pre-flight SEO & internal link health warnings.
  - **Model & API Enhancements (`models/Blog.ts`, `app/api/blogs/route.ts`, `app/api/blogs/[slug]/route.ts`, `app/api/(uploadingBlogs)/blogsUpload/route.ts`)**: Added `Blog.listAll()`, `Blog.getPillars()`, `Blog.updateBySlug()`, and `Blog.checkKeywordConflict()`. Updated `GET /api/blogs` to support `?all=true`, `?contentType=pillar`, and `?checkKeyword=...`. Added `PUT /api/blogs/[slug]` and `?fresh=1` bypass on `GET /api/blogs/[slug]`. Enforced `409 Conflict` when duplicate `primaryKeyword` is submitted.
  - **Standalone CLI Link & Cluster Auditor (`scripts/check-links.ts`)**: Created CLI script auditing keyword cannibalization, hub-spoke reciprocity, broken `/blogs/` internal links, outbound internal link density (`>= 3`), orphan detection (`>= 3` incoming links), and anchor text diversity (`<= 40%` identical anchor text).
- **2026-11-01 (Phase 5 - Admin Authentication & API Protection)**:
  - **Session Helper (`lib/admin-auth.ts`)**: Implemented cryptographic HMAC-SHA256 session token generation and verification using Web Crypto API (`crypto.subtle`). Runs seamlessly in both Next.js Edge Middleware and Node.js Server environments with zero external dependencies.
  - **Auth API (`app/api/admin/auth/route.ts`)**: Created endpoints for `POST` (verifies admin password and sets HTTP-only `admin_session` cookie for 7 days), `GET` (checks session status), and `DELETE` (clears cookie on logout).
  - **Admin Login UI (`app/admin/login/page.tsx`)**: Built dedicated dark-mode login portal with show/hide password toggle, loading feedback, error banners, and redirect to `/admin`.
  - **Edge Route Protection (`middleware.ts`)**: Added Next.js Edge middleware intercepting all `/admin/*` routes (except `/admin/login`), redirecting unauthenticated visitors to `/admin/login`.
  - **API Mutation Defense**: Enforced `verifyAdminRequest` on mutating endpoints (`POST /api/blogs`, `DELETE /api/blogs`, `PUT /api/blogs/[slug]`, and `POST /api/blogsUpload`). Returns `401 Unauthorized` without a valid admin session while keeping public `GET` queries open for SEO.
  - **Admin Navigation (`app/admin/components/AdminNav.tsx`)**: Added Sign Out button with confirmation and cookie invalidation.
- **2026-11-01 (Phase 6 - Web Accessibility & UI/UX Audit & Hardening)**:
  - **Comprehensive WCAG 2.1/2.2 AA Audit**: Audited all blog and admin blog files across keyboard navigation, visible focus indicators, form bindings, dialog semantics, color contrast, and mobile touch targets.
  - **Form Accessibility & Field Bindings (`app/admin/components/BlogForm.tsx`)**: Bound all form `<label>`s to inputs with explicit `id` and `htmlFor` attributes (Title, Slug, Keyword, Category, Tags, Date, Read Time, Summary, TL;DR, Author, Alt Text, and File upload). Added `role="radiogroup"` and `role="radio"` with `aria-checked` to the Content Role selection cards. Added descriptive `aria-label`s to dynamic block builder controls (Move Up/Down, Delete, Heading Select/Input, Paragraph, FAQ items, YouTube, Instagram, PDF).
  - **Modal Semantics & Keyboard Focus Trap (`app/admin/page.tsx`)**: Added `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, automatic focus on Cancel, and `Escape` key dismissal to the Delete Confirmation dialog.
  - **Focus States & Keyboard Usability**: Implemented clear, high-contrast `focus-visible:ring-2 focus-visible:ring-offset-2` indicators on all cards, buttons, filter pills, jump links, and form inputs across both frontend and admin.
  - **Copy Link Interactive Feedback (`app/components/(Blog)/BlogClientWrapper.tsx`)**: Added live visual confirmation badge ("Copied!") with `aria-live="polite"` and enlarged touch target to 44px.
  - **Color Contrast & Touch Targets**: Upgraded text contrast tokens in light mode (`text-cyan-700` replacing `text-cyan-600` for 5.2:1 ratio) and dark mode (`text-gray-400` / `text-neutral-400` replacing muted 500 shades). Increased action buttons to minimum 36-44px targets.
  - **Navigation Polish (`app/admin/components/AdminNav.tsx`)**: Added `aria-current="page"` on active routes, `rel="noopener noreferrer"`, and explicit `(opens in a new tab)` accessible labels on external links.
- **2026-11-01 (Admin Post Editing Investigation & Integration)**:
  - **Root Cause Analysis (Invisible Posts in Table)**: Discovered that `/admin/page.tsx` unpacked API results as `data?.blogs`, whereas `GET /api/blogs?all=true` returned the serialized array directly. This caused `blogs` state to initialize to `[]`, leaving the table empty and obscuring the Edit button. Fixed by handling `Array.isArray(data) ? data : data?.blogs || []`.
  - **Root Cause Analysis (Blank Edit Form)**: Discovered that `app/admin/edit-post/[slug]/page.tsx` passed `data?.post` into `initialPost`, while `BlogForm.tsx` accessed `initialPost?.post?.metadata`, resulting in undefined fields and a blank form. Normalized `BlogForm` to accept both `{ post: { metadata, body } }` and `{ metadata, body }`, and added `key={slug}` on `<BlogForm>` to guarantee complete component re-initialization.
  - **Direct Edit Integration on `/admin`**:
    1. Made post titles in the table clickable links pointing directly to `/admin/edit-post/[slug]` with hover feedback and accessible tooltips.
    2. Upgraded the "Edit" action button in every table row with an accented indigo badge style (`border-indigo-500/40 bg-indigo-950/40 text-indigo-200`) and clear pencil icon.
    3. Added a "Quick Edit Post" jump selector in the header toolbar next to "New Article", allowing admins to instantly pick any post from a dropdown and navigate straight to its edit form without scrolling or pagination.
    4. Enabled `AdminNav` across all admin routes (`/admin`, `/admin/create-post`, `/admin/edit-post/[slug]`) and added an active `Edit Post` route badge when on the edit page.

---

# Content Architecture

### Read-Only Audit Summary (Phase 0 Baseline)

#### 1. What Exists
- **Pages**:
  - `app/blogs/page.tsx`: Blog index page (Server Component) wrapping a hero banner (`HomePage`), a suspense skeleton, and `FeaturedWrapper` fetching posts via `Blog.list()`.
  - `app/blogs/[slug]/page.tsx`: Dynamic single post page (Server Component) using React `cache()`, dynamic metadata, JSON-LD Schema generation, and `BlogClientWrapper`.
  - `app/admin/create-post/page.tsx`: Client-side admin dashboard to publish blog posts with dynamic blocks (headings, paragraphs, lists, YouTube, Instagram, PDF) and Cloudinary image upload.
  - `app/(Auth)/SignIn/page.tsx`: Client-side OTP sign-in / sign-up page (`/api/otp/send-otp`, `/api/otp/verify-otp`).
- **Components**:
  - `app/components/(Blog)/Home.tsx`: Hero section with trust badge and rating.
  - `app/components/(Blog)/Featured.tsx`: Grid with client-side pagination ("Explore More Articles") and framer-motion animations.
  - `app/components/(Blog)/BlogClientWrapper.tsx`: Post reader displaying title, category badge, read time, featured image, social sharing, website developer CTA promo card, sidebar with `MiniCard` (pillar guide & cluster links), and bottom `BigCard` grid for recommended articles.
  - `app/components/(Blog)/(homepage)/Blogs.tsx` & `BlogsWrapper.tsx`: Homepage blog preview section (top 6 posts).
- **Data Model (`models/Blog.ts`)**:
  - Mongoose collection: `"Portfolio"`.
  - Schema includes: `slug`, `title`, `contentType` (`"pillar" | "supporting" | "standalone"`), `pillarSlug`, `relatedSlugs`, `category`, `tags`, `publishDate`, `readTimeMinutes`, `featuredImage` (`url`, `altText`), `summary`, `author` (`name`, `url`), and `body` (block array).
  - Helper methods: `Blog.save`, `Blog.list`, `Blog.getBySlug`, `Blog.deleteBySlug`, `Blog.getCardsBySlugs`, `Blog.getSupportingByPillar`, `Blog.getByCategory`, `Blog.getRelatedBundle`.
- **API Routes**:
  - `GET /api/blogs`: Paginated blog list.
  - `POST /api/blogs`: Create blog.
  - `DELETE /api/blogs`: Delete blog by slug (currently has a syntax bug: calls undefined `connectDB()`).
  - `GET /api/blogs/[slug]`: Fetch single blog post by slug with caching headers.
  - `POST /api/blogsUpload`: Redundant blog creation endpoint used by admin.
  - `POST /api/upload`: Cloudinary image upload endpoint.
- **Auth Protection**:
  - **None**. `/admin/create-post`, `/api/blogs`, `/api/blogsUpload`, and `/api/upload` have no authentication or session checks.

#### 2. What is Missing or Broken for a Pillar/Cluster System
- **Admin UI Disconnect**: Admin form does not expose `contentType` (pillar vs supporting vs standalone), `pillarSlug` selector, or `relatedSlugs` selector. All posts saved from the UI default to `standalone`.
- **No Edit/Update Capability**: No UI exists to edit existing posts, reassign pillars, or manage clusters.
- **External Links on Internal URLs**: In `BlogClientWrapper.tsx`, all Markdown links `[Text](URL)` force `target="_blank"` and `rel="noopener noreferrer"`, violating internal linking best practices for pillar-cluster compounding.
- **Missing Breadcrumbs**: Neither visual breadcrumbs nor schema breadcrumbs (`BreadcrumbList`) exist to establish clear topic hierarchy.
- **Missing Anchor Links & Table of Contents (TOC)**: Headings do not generate URL IDs for anchor navigation, making long-form pillar articles difficult to navigate.
- **Flat Indexing**: `/blogs` index presents a uniform list without surfacing pillar guides as distinct hub topics.

#### 3. Current SEO State
- **Canonical URLs**: Missing canonical tags in `generateMetadata` for `/blogs/[slug]`.
- **Sitemap**: `app/sitemap.ts` includes `/blogs` but does not query or include dynamic blog posts (`/blogs/[slug]`).
- **Schema Type**: Uses `@type: "NewsArticle"` instead of `"Article"` or `"BlogPosting"`.
- **Author URL**: Default author URL in model and admin page points to `https://saharanpurprice.in/about` instead of `https://webcontractor.in/about`.
- **Stray Copy/Keywords**: Default fallback tags and hero copy include real-estate keywords and placeholder text (e.g., "Saharanpur Real Estate", "Plot").

#### 4. Risks If We Change Things
- **Database Backwards Compatibility**: Must preserve legacy schema fields in `Portfolio` collection so existing published posts remain readable.
- **URL Disruption**: Existing URL path is `/blogs/[slug]`. Any path changes would require 301 redirects to avoid breaking search engine rankings.
- **Filesystem / Serverless Limitations**: Reliance on local `fs.existsSync` inside Next.js serverless functions can cause image fallback issues on platforms like Vercel.

---

### Approved Phase 1 Architecture: Pillar & Cluster System (`pillar-content-architecture`)

Both **Frontend** and **Admin** phases must strictly adhere to this specification.

#### 1. Content Types & Page Anatomy

| Content Role | DB `contentType` | Admin UI Label | Target Word Count | Required Page Anatomy |
| :--- | :--- | :--- | :--- | :--- |
| **Pillar** | `"pillar"` | **Pillar Guide (Hub)** | 2,500–5,000+ words | 1. Hero with **"Complete Guide"** badge<br>2. **TL;DR / Executive Summary** box (150–250 words for AI/AEO citation)<br>3. Auto-generated **Table of Contents (TOC)** from H2/H3 headings with `#anchor` jump links<br>4. Deep-dive body sections with contextual followable links to cluster posts<br>5. **"Chapters in This Guide" Hub Section** displaying all 8–12 child cluster cards<br>6. Structured **FAQ** section (`FAQPage` JSON-LD schema)<br>7. Featured placement at the top of `/blogs` index |
| **Cluster** | `"supporting"` | **Cluster Article (Spoke)** | 800–2,000 words | 1. Focused Hero<br>2. **Early Pillar Callout Banner** at the top of the article linking UP to the parent Pillar (`pillarSlug`)<br>3. Focused body answering one specific facet (with optional TOC if 3+ H2s)<br>4. Sticky sidebar showing **Parent Pillar ("Complete Guide")** + up to 5 sibling cluster cards<br>5. Bottom **Recommended Articles** (3 cards from `relatedSlugs` → sibling fallback → category fallback) |
| **Standalone** | `"standalone"` | **Standalone Post** | Any | 1. Standard Hero & body (`pillarSlug: null`)<br>2. Bottom **Recommended Articles** (from `relatedSlugs` → category fallback) |

#### 2. Parent-Child Relationships & Data Model (`models/Blog.ts`)
Collection remains `"Portfolio"`. Schema fields inside `post.metadata`:
- `slug`: `String` (required, unique, indexed)
- `title`: `String` (required)
- `primaryKeyword`: `String` (unique, sparse, indexed — enforces cannibalization protection)
- `contentType`: `enum: ["pillar", "supporting", "standalone"]` (default: `"standalone"`)
- `pillarSlug`: `String | null` (indexed; required when `contentType === "supporting"`, automatically cleared to `null` when `contentType` is `"pillar"` or `"standalone"`)
- `relatedSlugs`: `String[]` (default `[]`; manual lateral/recommended slugs, up to 3)
- `tldr`: `String` (default `""`; optional 150–250 word executive summary for Pillar/Cluster AEO citations)
- `category`: `String` (e.g. `"Healthcare Web Development"`, `"Ecommerce Web Development"`, `"Education Web Development"`)
- `tags`: `String[]` (default `[]`)
- `publishDate`: `String` (`YYYY-MM-DD`)
- `readTimeMinutes`: `Number`
- `featuredImage`: `{ url: String, altText: String }`
- `summary`: `String` (SEO meta description)
- `author`: `{ name: { type: String, default: "Shivansh Singh" }, url: { type: String, default: "https://webcontractor.in/about" } }`
- `post.body`: Array of content blocks (`heading`, `paragraph`, `list`, `youtube`, `instagram`, `pdf`, `html`/`embed`, `section`).

**CARD_PROJECTION Update**:
- Include `"post.metadata.contentType": 1`, `"post.metadata.pillarSlug": 1`, and `"post.metadata.primaryKeyword": 1` in `CARD_PROJECTION` and `toCard()` so cards on `/blogs` and in sidebars know whether an article is a Pillar Guide or Cluster piece.

#### 3. URL Structure & Breadcrumb Navigation
- **URL Structure**: Flat `/blogs/[slug]` for all posts.
- **Breadcrumbs** (Visual component above article hero + `BreadcrumbList` JSON-LD in `app/blogs/[slug]/page.tsx`):
  - **Pillar**: `Home (/)` › `Blog (/blogs)` › `[Pillar Title]`
  - **Cluster**: `Home (/)` › `Blog (/blogs)` › `[Parent Pillar Title (/blogs/[pillarSlug])]` › `[Cluster Title]`
  - **Standalone**: `Home (/)` › `Blog (/blogs)` › `[Post Title]`

---

### Approved Phase 1B SEO Cluster Plan (`seo-cluster`)

Target Market: **India (Pan-India Commercial Clients, English Language)**.
Dominant Intent: **100% Commercial / Transactional** (Pricing, cost breakdown, ROI calculation, hiring developers, agency vs freelancer, custom Next.js vs CMS).

#### 1. The 3 Industry Pillars & Cluster Matrix

```
                    [Pillar 1: Healthcare & Hospital Web Dev in India]
                       ├── Spoke 1.1: Hospital Website Development Cost in India (Pricing Guide)
                       ├── Spoke 1.2: Clinic & Doctor Appointment Booking Website Cost
                       ├── Spoke 1.3: Custom Hospital Portal vs Practo/Third-Party ROI
                       ├── Spoke 1.4: Cost of Building an Online Pharmacy & Telemedicine Web App in India
                       ├── Spoke 1.5: How to Hire a Healthcare Web Developer in India (Checklist & Rates)
                       ├── Spoke 1.6: Hidden Maintenance & Server Costs of Hospital Websites in India
                       ├── Spoke 1.7: Healthcare SEO & Lead Generation Website Cost in India
                       └── Spoke 1.8: Custom Next.js vs WordPress for Indian Hospitals (Cost & Security)

                    [Pillar 2: E-commerce Web Development in India]
                       ├── Spoke 2.1: E-commerce Website Development Cost in India (Complete Price Breakdown)
                       ├── Spoke 2.2: Shopify vs Custom Next.js E-commerce Cost in India (Long-term ROI)
                       ├── Spoke 2.3: Indian Payment Gateway Integration Cost (Razorpay, Cashfree, PayU)
                       ├── Spoke 2.4: Multi-Vendor Marketplace Development Cost in India
                       ├── Spoke 2.5: Cost of Building a Direct-to-Consumer (D2C) Brand Website in India
                       ├── Spoke 2.6: Hiring E-commerce Freelancers vs Agencies in India (Cost Comparison)
                       ├── Spoke 2.7: E-commerce Website Speed & Core Web Vitals Optimization Cost
                       └── Spoke 2.8: E-commerce Conversion Rate Optimization (CRO) Web Design Pricing in India

                    [Pillar 3: Education & EdTech Web Development in India]
                       ├── Spoke 3.1: School & College Website Development Cost in India
                       ├── Spoke 3.2: Custom Learning Management System (LMS) Development Cost in India
                       ├── Spoke 3.3: Online Coaching & Course Selling Website Pricing in India
                       ├── Spoke 3.4: Student Admission & Fee Payment Portal Development Cost
                       ├── Spoke 3.5: Custom EdTech Web Application vs Teachable/Moodle Cost Comparison
                       ├── Spoke 3.6: How Much Does It Cost to Hire a Next.js Developer for EdTech in India?
                       ├── Spoke 3.7: Video Streaming & Secure Course Player Infrastructure Costs in India
                       └── Spoke 3.8: ROI of Custom Web Portals for Indian Schools and Coaching Institutes
```

---

# Phase Status
- [x] Phase 0: Read-Only System & SEO Audit (Completed 2026-11-01)
- [x] Phase 1A: Pillar Content Architecture Design & Approval (Completed 2026-11-01)
- [x] Phase 1B: SEO Cluster & Linking Architecture (Completed 2026-11-01)
- [x] Phase 2: Technical SEO, Dynamic Sitemap, Server Metadata & Schema Implementation (Completed 2026-11-01)
- [x] Phase 3: Frontend Pillar/Cluster UX, TOC, Breadcrumbs, Followable Links & Category Filtering (Completed 2026-11-01)
- [x] Phase 4: Admin Dashboard & Blog Management (Posts Table, Search/Filter, Create/Edit Form, & Link Validation) (Completed 2026-11-01)
- [x] Phase 5: Admin Authentication & API Protection (Login Page, Edge Middleware, HTTP-Only Cookie, API Defense, & Logout) (Completed 2026-11-01)
- [x] Phase 6: Web Accessibility & UI/UX Audit & Hardening (WCAG 2.1/2.2 AA Compliance, Focus Visible Rings, Form Bindings, & Dialog Traps) (Completed 2026-11-01)
- [x] Phase 7: Post Edit Functionality Integration & Fix (Data Normalization, Quick Edit Selector, Clickable Title, Actions Column Button) (Completed 2026-11-01)

---

# Files Touched
- `models/Blog.ts` (Added `primaryKeyword`, `tldr`, standardized author defaults, updated projections and retrieval limits, added `Blog.getSitemapData()`, `Blog.listAll()`, `Blog.getPillars()`, `Blog.updateBySlug()`, `Blog.checkKeywordConflict()`)
- `app/sitemap.ts` (Made `sitemap()` async, dynamically querying MongoDB to generate `/blogs/[slug]` entries with priorities & timestamps)
- `app/blogs/page.tsx` (Removed `Home.tsx`, enhanced metadata, added server-rendered `CollectionPage` + `BreadcrumbList` schema)
- `app/blogs/[slug]/page.tsx` (Added self-referencing canonical, OG article metadata, `BlogPosting` schema, hierarchical `BreadcrumbList`, and strict `FAQPage` schema)
- `app/components/(Blog)/Featured.tsx` (Integrated category filter tabs, custom WebContractor hero, pillar badges, empty filter states, WCAG AA contrast adjustments, `aria-pressed` filter buttons, and `focus-visible` styling)
- `app/components/(Blog)/BlogClientWrapper.tsx` (Added visual breadcrumbs, TL;DR box, early pillar banner, TOC anchor headings, chapters grid, followable internal links, accessible 44px social share buttons, and copy-link live confirmation tooltip with `aria-live="polite"`)
- `app/api/blogs/route.ts` (Fixed `connectDB` reference error, added `?all=true`, `?contentType=pillar`, `?checkKeyword=...` queries, `primaryKeyword` conflict check on `POST`, and verified admin auth on `POST`/`DELETE`)
- `app/api/blogs/[slug]/route.ts` (Added `?fresh=1` cache bypass for admin edits and `PUT` handler with `primaryKeyword` conflict validation and admin auth verification)
- `app/api/(uploadingBlogs)/blogsUpload/route.ts` (Added `primaryKeyword` conflict validation and verified admin auth before saving)
- `app/admin/components/AdminNav.tsx` (Created shared sticky admin header linking `/admin`, `/admin/create-post`, dynamic `/admin/edit-post/[slug]` active indicator, `/blogs`, Sign Out button, `aria-current="page"`, `rel="noopener noreferrer"`, and focus rings)
- `app/admin/components/BlogForm.tsx` (Created unified Create/Edit blog form; normalized `initialPost` data shape handling both `{ post: { metadata, body } }` and `{ metadata, body }`; added live keyword conflict check, dynamic block builder, and robust PUT response handling)
- `app/admin/page.tsx` (Fixed `fetchAllBlogs` API response parsing; enabled `AdminNav`; made article titles clickable edit links; styled prominent indigo Edit button in actions column; added "Quick Edit Post" combobox selector in header toolbar)
- `app/admin/create-post/page.tsx` (Enabled `AdminNav` and `BlogForm` in `create` mode)
- `app/admin/edit-post/[slug]/page.tsx` (Enhanced dynamic edit page with robust slug decoding, full document passing to `initialPost`, re-mount keying, and back button)
- `scripts/check-links.ts` (Created standalone CLI script to audit keyword cannibalization, hub-spoke reciprocity, broken internal links, orphan detection, and anchor text diversity)
- `lib/admin-auth.ts` (Created Web Crypto HMAC-SHA256 session token generator, password validator, and request verifier)
- `app/api/admin/auth/route.ts` (Created login, session verify, and logout endpoints setting secure HTTP-only cookies)
- `app/admin/login/page.tsx` (Created dedicated dark-mode admin login portal with show/hide password toggle, accessible `role="alert"`, and focus visible styling)
- `middleware.ts` (Created Edge middleware protecting all `/admin/*` routes against unauthenticated access)
- `AGENTS_PLAN.md` (Updated Decisions Log, Phase Status, Files Touched, Open Questions, and Handoff Notes)

---

# Open Questions
- [x] ~~1. **Target Verticals & Hub Structure**~~ *(Resolved 2026-11-01: 3 distinct industry pillars: Healthcare/Hospitals, E-commerce, Education in India)*
- [x] ~~2. **Intent Focus**~~ *(Resolved 2026-11-01: 100% Commercial / Transactional pricing, cost, and developer hiring intent)*
- [x] ~~3. **Link Checking & Orphan Detection**~~ *(Resolved 2026-11-01: Standalone automated CLI script `scripts/check-links.ts`)*
- [x] ~~4. **Cannibalization Enforcement**~~ *(Resolved 2026-11-01: Enforce unique `primaryKeyword` in DB schema and Admin UI)*
- [x] ~~5. **App-level files approval**~~ *(Resolved 2026-11-01: Approved updating `app/sitemap.ts` and `app/robots.ts`)*
- [x] ~~6. **Schema Type Selection**~~ *(Resolved 2026-11-01: Confirmed `BlogPosting` for blog post schema)*
- [x] ~~7. **Organization Details**~~ *(Resolved 2026-11-01: Domain `https://webcontractor.in`, Org `WebContractor`, Author `Shivansh Singh`, Logo `/icon.png`)*
- [x] ~~8. **Admin Phase Questions**~~ *(Resolved 2026-11-01: Posts Table at `/admin`, Edit page at `/admin/edit-post/[slug]`, and Admin Auth left open per user choice to focus on dashboard functionality)*

---

# Handoff Notes for the Admin Phase
The admin interface must produce and edit documents matching the exact structure required by the frontend and SEO schemas:

### 1. Document Structure Expected by Frontend
Every post stored in MongoDB (`"Portfolio"` collection) must have:
```typescript
{
  post: {
    metadata: {
      slug: string; // URL-safe slug, unique, lowercase, hyphenated
      title: string; // Full article title
      primaryKeyword: string; // Target query (enforced unique to prevent cannibalization)
      contentType: "pillar" | "supporting" | "standalone"; // Content architecture role
      pillarSlug: string | null; // Required if contentType === "supporting"; points to parent pillar's slug
      relatedSlugs: string[]; // Up to 3 related article slugs for recommended reading
      tldr: string; // 150-250 words executive summary (renders in TL;DR box & AEO citation)
      category: string; // e.g. "Healthcare Web Development", "Ecommerce Web Development", "Education Web Development"
      tags: string[]; // Array of topic tags
      publishDate: string; // YYYY-MM-DD
      readTimeMinutes: number; // Estimated reading time
      featuredImage: {
        url: string; // Cloudinary secure URL
        altText: string; // Descriptive alt text
      };
      summary: string; // Meta description for search engines
      author: {
        name: string; // Defaults to "Shivansh Singh"
        url: string; // Defaults to "https://webcontractor.in/about"
      };
    };
    body: ContentBlock[]; // Array of dynamic blocks: heading, paragraph, list, youtube, instagram, pdf, html/embed, section
  }
}
```

### 2. Admin UI Requirements
- **Posts Table**: List view of all posts with search by title/slug/keyword, filter by `contentType` (All, Pillar, Cluster, Standalone) and Category, displaying status badges, date, read time, and actions (Edit, View Live, Delete).
- **Create & Edit Forms**:
  - Content type radio selector (`Pillar Guide (Hub)`, `Cluster Article (Spoke)`, `Standalone Post`).
  - Dynamic **Parent Pillar dropdown** (fetching existing pillars from MongoDB) when `Cluster Article` is selected.
  - Multi-select or chip input for `relatedSlugs` (suggesting existing posts).
  - Pre-flight duplicate check on `primaryKeyword` before saving.
  - In-form validation warning if a cluster post has `< 3` internal links or lacks a link to its parent pillar.
- **API Endpoints to Support**:
  - `GET /api/blogs/pillars`: Fetch list of all active pillars (implemented via `GET /api/blogs?contentType=pillar`).
  - `GET /api/blogs/[slug]`: Fetch full document for editing (supports `?fresh=1`).
  - `PUT /api/blogs/[slug]`: Update existing post document.
  - `POST /api/blogs`: Create new post.
  - `DELETE /api/blogs`: Delete post by slug.
  - `POST /api/upload`: Cloudinary image upload.

### 3. Phase 4 Completion & Editorial Maintenance Handoff
- **Publishing Workflow**:
  1. Publish each of the **3 Core Industry Pillar Guides** first (`contentType: "pillar"`): Healthcare, E-commerce, and Education Web Development in India.
  2. When publishing any of the **8–12 Cluster Articles** per pillar (`contentType: "supporting"`), select its parent Pillar Guide in the **Parent Pillar (`pillarSlug`)** dropdown and include at least 1 in-body markdown link (`[Anchor Text](/blogs/parent-pillar-slug)`) back to the pillar plus 2+ lateral links to sibling cluster articles.
  3. Run `npx tsx scripts/check-links.ts` periodically (e.g., quarterly or after publishing a new cluster batch) to audit broken internal links, orphan articles, and anchor text diversity.

### 4. Admin Authentication Configuration
- Set `ADMIN_PASSWORD` (or `ADMIN_SECRET`) in `.env.local` to configure your custom admin password.
- Any attempt to access `/admin`, `/admin/create-post`, or `/admin/edit-post/*` without an active session automatically redirects to `/admin/login`.
- Session tokens are stored in an `httpOnly`, `secure`, `sameSite: "lax"` cookie named `admin_session`, signed with HMAC-SHA256 and valid for 7 days.
- Mutating endpoints (`POST /api/blogs`, `PUT /api/blogs/[slug]`, `DELETE /api/blogs`, `POST /api/blogsUpload`) reject unauthenticated requests with `401 Unauthorized`.
- Public read endpoints (`GET /api/blogs`, `GET /api/blogs/[slug]`) remain open for SEO indexing and visitor traffic.
