# Project Agent Rules

## SCOPE
- Only work on the files and folders explicitly approved by the user for the current phase.
- Do not open, edit, move, rename, delete, or refactor anything outside the approved scope.
- Read only the approved scope plus `AGENTS_PLAN.md`.
- If a small change outside the approved scope is truly needed, stop and ask before touching it.
- Keep Social Media Service and Web Development untouched.

## ASK, DON'T ASSUME
- Never guess about content, naming, URL structure, categories, design, or business decisions.
- Ask for approval in one batch before proceeding.
- Stop and ask if a requirement or file location is unclear.

## SKILLS
- Read the `SKILL.md` for a named skill before applying that skill.
- Do not copy stack-specific code that does not fit this project.
- Preserve the existing authentication implementation exactly.
- Do not adopt unrelated starter or CMS setup code.

## PLAN FILE
- Read `AGENTS_PLAN.md` at the start of every task.
- Update it at the end of every phase with decisions, build progress, touched files, open questions, and handoff notes.
- Never delete earlier entries.
- Keep the plan consistent with the architecture approved for this task.

## WORKING STYLE
- Plan first and wait for approval before writing implementation code.
- Keep changes small and reviewable.
<!-- - Do not install dependencies without approval. -->
- After each phase, summarize touched files, test targets, and remaining work.

## UNUSED FILE ALERT
- If you naturally notice a potentially unused, obsolete, or unnecessary file while working, mention it in the final summary.
- Do not perform extra searches, checks, or investigations to verify it.
- Do not open, edit, move, or delete such files.
- Simply report the file path and why it caught your attention as **Potentially Unused File**.
- Leave further investigation and decisions to me.

## DESIGN SYSTEM, THEME & TYPOGRAPHY
- **Light Theme Only**: Never add `dark:` Tailwind classes or dark-mode styles. Whenever working on any approved file, remove any existing `dark:` classes from that file.
- **Colors from `app/globals.css`**: Always use the semantic color tokens defined in `app/globals.css` (`base`, `surface`, `primary`, `primary-hover`, `secondary`, `secondary-strong`, `accent`, `text`, `muted`, `border`). If you open an approved file that still uses hardcoded colors or `dark:` classes, report it to the user and ask for confirmation before updating it.
- **Global Responsive Typography**: Rely on `app/globals.css` (`Space Grotesk` for headings, `Inter` for body, with responsive `clamp()` sizing, `line-height`, and `letter-spacing`) by default. Only add page-specific responsive typography overrides in a component/page when the global scale cannot handle that specific layout.