<!-- Create AGENTS.md in the project root. Do not touch any other file.

Write these as strict rules:

1. SCOPE
   - Only work on the files/folders I list in each prompt under "ALLOWED SCOPE".
   - Do not open, edit, or refactor anything outside it.
   - Do NOT scan the whole repository. Read only the allowed scope plus AGENTS_PLAN.md.
   - If a small change in an outside file is truly needed, STOP and ask me first. Name the file, the exact change, and why. Only proceed after I approve.
   - If the allowed scope seems too small for the task, tell me which extra files you need. Keep it minimal.

2. ASK, DON'T ASSUME
   - Never guess about content, naming, URL structure, categories, design, or business decisions.
   - Ask me questions first, in one batch. Wait for my answers before implementing.
   - If something is unclear mid-task, stop and ask.

3. SKILLS
   - All skills are in [EDIT: .agents/skills/ - confirm the exact path].
   - Before each phase, read the SKILL.md of the skills I name and follow them.
   - Skills are references, not templates. Do not copy their stack-specific code if it doesn't fit this project.
   - Do NOT adopt Sanity-specific code from the building-blog skill. Extract compatible requirements only.
   - Do NOT import the Kiranism starter or its Clerk setup. Borrow UI patterns only.
   - Preserve my existing authentication exactly as it is.

4. PLAN FILE (AGENTS_PLAN.md in the root)
   - Read it at the start of every task.
   - Update it at the end of every phase with: what was decided, what was built, files created/edited, open questions, and "handoff notes for the next phase".
   - Never delete earlier entries. Only append or mark them as superseded.
   - Everything in this plan must stay consistent with the architecture from Phase 1 (pillar-content-architecture).

5. WORKING STYLE
   - Plan first, then wait for my approval before writing code.
   - Keep changes small and reviewable.
   - Do not install new dependencies without asking.
   - After each phase, show a summary: files touched, what to test, what's left.

Also create AGENTS_PLAN.md with these empty sections:
Project overview | Decisions log | Content architecture | Phase status | Files touched | Open questions | Handoff notes -->