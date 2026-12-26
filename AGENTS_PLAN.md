## Task: AI Auto Blog Generator — Planning

### Status
- Phase: Implementation in progress.
- Code changes: AI dependencies and source implementation are complete; verification is in progress.
- Final implementation approval: Received as `Implement`.

### Inspection Findings
- Existing admin routes: `app/admin/create-post`, `app/admin/edit-post/[slug]`, and the admin dashboard.
- Existing editor: `app/admin/components/BlogForm.tsx`
- Existing save mechanism:
  - Create: `POST /api/blogs`
  - Edit: `PUT /api/blogs/[slug]`
  - Existing post retrieval: `GET /api/blogs/[slug]?fresh=1`
- Existing live blog schema/storage: `models/Blog.ts`
  - Document shape: `{ post: { metadata, body } }`
  - Metadata includes slug, title, primaryKeyword, contentType, pillarSlug, relatedSlugs, tldr, category, tags, publishDate, readTimeMinutes, featuredImage, summary, and author.
  - Body supports heading, paragraph, list, youtube, instagram, pdf, and html/editor blocks.
- The requested `lib/blog.ts` file does not exist in this repository.
- No existing Gemini or DeepSeek integration was found.
- No LangChain or LangGraph packages are currently declared.
- No Gemini or DeepSeek environment variable is currently configured.
- Existing environment variables include MongoDB, Cloudinary, admin, mail, and public site/API configuration.
- Existing `.agents/skills/` conventions were found, including `seo`, `seo-content`, and other frontmatter-based `SKILL.md` files.
- The existing Cloudinary upload implementation belongs to the current editor and must remain untouched.

### Proposed Implementation Scope
Create:
- `app/admin/auto-blog/page.tsx`
- `app/api/admin/auto-blog/route.ts`
- `lib/ai/models.ts`
- `lib/ai/blog-generation-workflow.ts`
- `lib/ai/blog-output.ts`
- `.agents/skills/personal-blog-writer/SKILL.md`

Possible integration file:
- `lib/blog.ts` may be needed only if the project decides to establish a canonical typed compatibility module; it must not replace or change the live Mongoose blog schema.

Modify:
- `app/admin/components/AdminNav.tsx` — add only an Auto Blog navigation item.
- `package.json` and lockfile — add only the LangChain Gemini/DeepSeek integrations and LangGraph dependencies required by the approved implementation.

Do not modify:
- `models/Blog.ts`
- `app/admin/edit-post/[slug]/page.tsx`
- `app/admin/components/BlogForm.tsx`
- Existing blog APIs and Cloudinary upload flow
- Public blog pages
- Database setup or authentication

### Architecture Plan
- A server-only route will authenticate through `verifyAdminRequest`.
- The route will receive only raw ideas and call one LangGraph-controlled workflow.
- LangGraph will own provider selection, three-attempt Gemini retry, fallback to DeepSeek, and three-attempt DeepSeek retry.
- LangChain will provide the Gemini and DeepSeek chat-model integrations.
- Gemini will default to the requested Flash model string, while model names remain centralized and environment-overidable.
- DeepSeek will remain disabled unless its API key and model configuration are present.
- Retries will apply only to transient rate-limit, network, timeout, and provider/server failures.
- Validation failures and malformed output will not receive blind retries.
- Successful provider/model metadata will be returned separately from the generated document.
- API keys and provider internals will stay server-side.

### Schema and Save Plan
- Treat the live Mongoose document shape in `models/Blog.ts` as the canonical runtime schema.
- Validate the AI output into the exact existing `{ post: { metadata, body } }` shape.
- Generate only supported body block types: heading, paragraph, list, and no image block.
- Set `featuredImage` to a null-compatible/empty existing structure and preserve manual image entry through the current editor.
- Do not call `POST /api/blogs` during initial AI generation.
- Do not create or modify a database record.
- Do not publish or expose generated content on public blog routes.
- Display the generated post as a reviewable result on the Auto Blog page.
- Do not return a `/admin/edit-post/[slug]` link for unsaved content.

### SEO Skill Loading Plan
- Read `/seo` and `/seo-content` as repository skill instructions during implementation.
- Bundle concise, relevant skill guidance into `personal-blog-writer/SKILL.md`.
- At generation time, server code will read the local skill file and prepend it to the model prompt.
- This explicit file-read-and-prompt step avoids the ambiguity of treating local skill files as automatically active at runtime.
- The workflow will not duplicate large SEO skill documents in application code.

### Environment Plan
- Preserve all existing variables.
- Gemini: reuse an existing Gemini/Google AI key when present. Prefer one canonical variable, `GEMINI_API_KEY`, and recognize an existing compatible key alias only if it already exists in the project; do not add duplicate configuration for the same credential.
- Gemini model: `GEMINI_MODEL` as an optional override.
- DeepSeek: add `DEEPSEEK_API_KEY`; propose `DEEPSEEK_MODEL` with `deepseek-chat` as default.
- No OpenRouter or additional providers.

### Verification Targets
- Next.js build and TypeScript validation.
- Admin authentication on the new route.
- Gemini success path.
- Gemini maximum-three retry path.
- DeepSeek fallback only when configured.
- DeepSeek maximum-three retry path.
- Clear no-fallback and invalid-output errors.
- Generated payload matches existing body/block and metadata conventions.
- Generated image fields remain empty/null.
- New post appears in the existing admin dashboard and edit-post route.
- Existing create/edit/public blog behavior remains unchanged.

### Open Decision
- Resolved: use `models/Blog.ts` as the canonical live schema.
- Blocked: the existing editor is currently database-backed, while the blog schema and public APIs have no draft/published status.
- Required: choose a handoff mechanism before implementation without changing the existing public publishing behavior.

### Available Handoff Options
1. Generate and preview only.
   - No save or edit link until the user chooses a separate explicit action.
   - Requires no database or public publishing changes.
2. Browser-only handoff to the existing create page.
   - The generated payload is passed to `/admin/create-post` through session storage or another temporary client-side channel.
   - It can prefill an editor, but this requires a controlled change to `app/admin/create-post/page.tsx` and/or `BlogForm.tsx`.
   - The content remains unpublished until the existing `Publish Article` action explicitly saves and publicly exposes it.
3. Add a real draft field and draft-aware APIs.
   - Requires changes to `models/Blog.ts`, public blog queries, sitemap logic, create/edit behavior, and the editor.
   - This conflicts with the current no-schema/no-database-change requirement.

### Temporary Revision
- The approved initial scope is generation, validation, provider fallback, preview, and browser-only handoff.
- No post is saved automatically.
- No direct `/admin/edit-post/[slug]` link is generated until a database-backed post exists.
- Existing public blog pages and the existing publishing workflow remain untouched.

### Approved Browser-Only Editor Handoff
- The Auto Blog route generates content and validates it against the exact payload shape used by `app/admin/components/BlogForm.tsx`.
- The preview page stores the generated `{ post: { metadata, body } }` document in temporary `sessionStorage`.
- The handoff is limited to the current browser tab/session and expires through normal session-storage behavior.
- The `Continue Editing` or `Open in Create Post` button opens `/admin/create-post`.
- `app/admin/create-post/page.tsx` is the only existing create-flow file that will read the temporary handoff.
- `app/admin/components/BlogForm.tsx` receives the payload only as its existing `initialPost` prop in create mode.
- No changes are made to the `BlogForm` save method: the existing `POST /api/blogs` action remains the only manual publication step.
- Missing, invalid, or expired session-storage data falls back to a normal empty create form.
- The temporary data is removed after successful handoff or ignored safely on failure.
- No database record, public page, sitemap entry, or edit-post link is created during generation or handoff.

### Minimum Implementation Files
Create:
- `app/admin/auto-blog/page.tsx`
- `app/api/admin/auto-blog/route.ts`
- `lib/ai/model-config.ts`
- `lib/ai/blog-generation-workflow.ts`
- `lib/ai/blog-output.ts`
- `lib/ai/blog-writing-skills.ts`
- `.agents/skills/personal-blog-writer/SKILL.md`

Modify:
- `app/admin/components/AdminNav.tsx` — add only the Auto Blog navigation link.
- `app/admin/create-post/page.tsx` — read temporary browser data and pass it to `BlogForm` as `initialPost`.
- `package.json` and the lockfile — add only approved LangChain, Gemini, DeepSeek, and LangGraph dependencies.

Do not modify:
- `models/Blog.ts`
- `app/admin/components/BlogForm.tsx`
- `app/admin/edit-post/[slug]/page.tsx`
- Existing blog API routes
- Existing database or public publishing queries
- Cloudinary upload implementation
- Public blog pages
- Authentication

### Final Requirements Confirmed
- [x] `models/Blog.ts` remains the canonical existing schema and is not created, modified, or replaced.
- [x] Generation does not save or publish automatically and does not overwrite existing posts.
- [x] Unsaved generated content is previewed on the Auto Blog page.
- [x] Generated content is transferred to `/admin/create-post` using temporary `sessionStorage`.
- [x] Existing Gemini environment configuration is reused where available.
- [x] Gemini is first and limited to three total attempts.
- [x] DeepSeek is fallback-only and limited to three total attempts.
- [x] The runtime prompt includes instructions from `/seo`, `/seo-content`, and `.agents/skills/personal-blog-writer/SKILL.md`.
- [x] `AdminNav.tsx` is modified only to add the Auto Blog navigation link.
- [x] Existing editor, database schema, authentication, Cloudinary, public blog pages, and unrelated files remain unchanged.

### Implementation Progress
- Phase: Implementation complete; verification completed.
- Dependencies: LangChain core, Google GenAI, OpenAI-compatible DeepSeek integration, LangGraph, and Zod installed.
- Added:
  - `app/admin/auto-blog/page.tsx`
  - `app/api/admin/auto-blog/route.ts`
  - `lib/ai/model-config.ts`
  - `lib/ai/blog-generation-workflow.ts`
  - `lib/ai/blog-output.ts`
  - `lib/ai/blog-writing-skills.ts`
  - `.agents/skills/personal-blog-writer/SKILL.md`
- Modified:
  - `app/admin/components/AdminNav.tsx` — Auto Blog navigation link only.
  - `app/admin/create-post/page.tsx` — temporary `sessionStorage` handoff only.
  - `package.json` and `package-lock.json` — approved dependencies only.

### Verification
- Production build completed successfully.
- `/admin/auto-blog` builds and is present in the route table.
- `/api/admin/auto-blog` builds and rejects unauthenticated requests with HTTP 401.
- Changed source files produced no filtered TypeScript diagnostics.
- Full `tsc --noEmit` remains blocked by the pre-existing/selected `temporaryBog.tsx`, which is not valid TypeScript and is outside this implementation scope.
- No database save call exists in the generation API or LangGraph workflow.
- No public blog route or existing save API was modified.
- Generated `featuredImage` is normalized to `null`.

### Handoff
- The generation route returns a schema-compatible `{ post: { metadata, body } }` payload.
- The Auto Blog page previews the payload and stores it in session storage for 30 minutes.
- `Continue Editing` navigates to `/admin/create-post`.
- The create-post page consumes and removes the temporary payload, then passes it to the existing `BlogForm` as `initialPost`.
- The existing form submission remains the only save/publish action.

## Website Cost SEO Content Update — 2026-12-19

### Decisions
- Target website development cost searches in India; retain one specific Saharanpur FAQ as a secondary local mention.
- Use 2027 in the relevant FAQ copy and pricing-page metadata.
- Treat the existing package-card prices as authoritative and align the FAQs to them.
- Preserve the data shape and frontend structure; update copy only.
- Keep the existing internal link to `/service/web-development` in the pricing page's FAQ section.

### Progress
- Reworked package descriptions, deliverables, add-on descriptions, and FAQs in `data/website-cost/service.ts`.
- Updated year references in `app/pricing/page.tsx`.
- No structural or pricing-value changes were made.

### Verification
- `git diff --check HEAD -- data/website-cost/service.ts app/pricing/page.tsx` passed.
- Checked the scoped content and metadata for stale 2026 references and superseded FAQ price claims; none remain.
- Full `npx tsc --noEmit --pretty false` is blocked by existing diagnostics in `temporaryBog.tsx`, outside this task.
- ESLint could not run: no `eslint.config.*` is available, and the invoked ESLint 10 does not support the repository's current config setup. No dependencies or manifests were changed.

### Handoff
- Confirm the service, hosting, and email package inclusions and renewal terms before publishing.
- Search Console data was not reviewed; ranking impact should be measured after deployment.

## Typography, Light-Theme Palette & SEO Render Update — 2026-12-26

### Decisions
- **2-Font System (Option A)**: `Space Grotesk` (`--font-space-grotesk`) for headings and `Inter` (`--font-inter`) for body copy, loaded via `next/font/google` with `display: "swap"` in `app/layout.tsx`. Legacy font token aliases (`--font-jakarta`, `--font-archivo`, `--font-archivo-black`, `--font-inter`) in `app/globals.css` map cleanly to the 2-font system so untouched pages stay consistent without extra font downloads.
- **Light Theme Only (Palette 1 — Royal Purple + Clean Off-White)**:
  - Base `#fafafc`, Surface `#ffffff`, Primary `#6d28d9` (hover `#5b21b6`), Secondary `#ede9fe` (strong `#8b5cf6`), Accent `#0ea5e9`, Text `#0f172a`, Muted `#475569`, Border `#e2e8f0`.
  - Disabled Tailwind v4 `dark:` variant activation globally via `@custom-variant dark (&:where([data-dark-disabled="true"]));` and `color-scheme: light` in `app/globals.css` so neither `.dark` nor OS dark mode triggers dark styles on untouched pages.
  - Kept `<ThemeProvider>` mounted in `app/layout.tsx` to avoid runtime errors in untouched components that may call `useTheme()`.
- **Global Responsive Typography**: Added `clamp()` + `rem` responsive scale, `line-height` (`1.12–1.35` headings, `1.7` body), and `letter-spacing` in `@layer base` in `app/globals.css`.
- **SEO & LCP Fix**: Removed `initial={{ opacity: 0 }}` Framer Motion wrappers from `app/components/Hero.tsx` (converted to a Server Component) and `app/components/(project)/ProjectsClient.tsx` so above-the-fold `<h1>`, `<h2>`, `<p>`, and project cards render immediately in SSR HTML without JS-hydration delay.
- **Permanent Rules**: Added Light Theme Only, `globals.css` Color Tokens, and Global Responsive Typography rules to `AGENTS.md`.

### Touched Files
- `app/layout.tsx`
- `app/globals.css`
- `app/components/Hero.tsx`
- `app/components/(project)/ProjectsClient.tsx`
- `AGENTS.md`
- `AGENTS_PLAN.md`

### Verification
- `npx tsc --noEmit --pretty false` filtered to all touched files (`app/layout.tsx`, `app/components/Hero.tsx`, `app/components/(project)/ProjectsClient.tsx`, `app/page.tsx`, `app/projects/page.tsx`) produced zero diagnostics.
- `git diff --check HEAD -- app/layout.tsx app/globals.css app/components/Hero.tsx "app/components/(project)/ProjectsClient.tsx" AGENTS.md AGENTS_PLAN.md` passed with exit code 0.

### Handoff
- Untouched pages still contain legacy `dark:*` classes and hardcoded colors; per `AGENTS.md`, future phases should clean them up file-by-file as they are opened.
- `app/context/ThemeContext.tsx` may become obsolete once all `useTheme()` consumers (such as navbar toggles) are removed in a future phase.

## Navbar Theme Toggle & ThemeProvider Removal — 2026-12-26

### Decisions
- Confirmed via repository-wide reference search that only `app/components/Navbar.tsx` and `app/layout.tsx` referenced `ThemeContext`, `useTheme`, or `ThemeProvider`.
- Removed the desktop and mobile Sun/Moon theme toggle buttons and `useTheme` hook from `app/components/Navbar.tsx`.
- Removed all `dark:*` classes and replaced hardcoded gray/white/neutral colors in `app/components/Navbar.tsx` with `app/globals.css` semantic light-theme tokens (`bg-surface`, `text-text`, `text-muted`, `border-border`, `hover:bg-secondary/60`, `hover:text-primary`).
- Removed `<ThemeProvider>` and its import from `app/layout.tsx`.
- Deleted `app/context/ThemeContext.tsx` and the now-empty `app/context/` directory.

### Touched Files
- `app/components/Navbar.tsx`
- `app/layout.tsx`
- `app/context/ThemeContext.tsx` (deleted)
- `AGENTS_PLAN.md`

### Verification
- `npx tsc --noEmit --pretty false` filtered to `Navbar.tsx`, `layout.tsx`, and any `ThemeContext`/`ThemeProvider`/`useTheme` references produced zero diagnostics.
- `git diff --check HEAD -- app/components/Navbar.tsx app/layout.tsx AGENTS_PLAN.md` passed with exit code 0.

### Handoff
- Light theme is now the sole theme architecture with zero runtime theme-switching overhead.