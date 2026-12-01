# Project Overview

# Decisions Log
- 2026-12-01: Recommended separate detail pages under `/service/ai-video-automation`.
- 2026-12-01: Approved `/service/ai-video-automation/claude-capcut`.
- 2026-12-01: Claude + Remotion remains a coming-soon card until final content is supplied.
- 2026-12-01: Main-page hero uses `/Personal_Image.jpeg`.

# Content Architecture
- Shared content registry: `data/AI Automation/content.tsx`
- Main hub: `/service/ai-video-automation`
- Detail route: `/service/ai-video-automation/claude-capcut`
- Claude + Remotion content structure is retained in the shared registry with `coming-soon` status.

# Phase Status
- Implementation complete.

# Files Touched
- `data/AI Automation/content.tsx`
- `app/service/ai-video-automation/components/AIAutomationDetailClient.tsx`
- `app/service/ai-video-automation/claude-capcut/page.tsx`
- `app/service/ai-video-automation/components/AIVideoAutomationClient.tsx`
- `app/service/ai-video-automation/page.tsx`
- `app/sitemap.ts`
- `app/components/Navbar.tsx`
- `AGENTS_PLAN.md`

# Open Questions
- Detailed popular CapCut skill names and version-specific guidance.
- Additional Claude + CapCut mistakes and best practices.
- FAQ content and real limitations.
- Final Claude + Remotion content and examples.

# Handoff Notes
- Verified both `/service/ai-video-automation` and `/service/ai-video-automation/claude-capcut` with HTTP `200 OK` in Next.js development mode.
- Verified `/Personal_Image.jpeg` with HTTP `200 OK`.
- Added final CapCut skill names, version-specific notes, FAQ, and limitations only after more detailed content is supplied.
- 2026-12-01: Added the Claude + CapCut Cloudinary demonstration video to the detail-page right-side header column. Video URL is stored in `data/AI Automation/content.tsx`.
- 2026-12-01: Updated the Claude + CapCut demonstration video frame to a 9:16 portrait aspect ratio.
