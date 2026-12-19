# Build an AI Auto Blog Generator — Existing Next.js Project

## 1. First: Inspect the Project (Plan Only)

Before making any changes, inspect the existing project architecture.

Pay special attention to:

- Existing blog functionality.
- `app/admin/` structure.
- Existing `/admin/edit-post` functionality.
- `lib/blog.ts` — the existing blog schema.
- Existing Gemini integration inside the `lib/` folder.
- Existing API routes, database operations and blog creation workflow.
- Existing `.agents/` skills, particularly `/seo` and `/seo-content`.
- Existing environment variables and AI configurations.

Read the existing implementation before proposing anything.

**Do not modify any code yet.** First provide an implementation plan and wait for my explicit approval: `Implement`.

If anything is unclear, ask me questions before proceeding.

## 2. AI Integration — Gemini Primary + DeepSeek Fallback

Use:

- Google Gemini 3.8 Flash (Primary AI model).
- DeepSeek (Fallback AI model).
- LangChain.
- LangGraph.

### Model configuration

The system must support exactly two AI providers:

**1. Gemini — Primary**

- Use Gemini 3.8 Flash by default.
- Reuse the existing Gemini integration and environment variables wherever possible.
- Gemini must be the default model for every blog generation request.

**2. DeepSeek — Fallback**

- Add DeepSeek as a secondary provider.
- Use its environment variable only if required and not already available.
- I will provide the DeepSeek API key through an environment variable when needed.
- Do not make DeepSeek the default model.

Do not introduce OpenRouter, Jamil AI or any other AI providers.

### Retry and fallback strategy

Implement the following generation flow:

1. Attempt blog generation using Gemini.
2. If generation fails, retry Gemini.
3. Allow a maximum of 3 Gemini attempts in total.
4. If all 3 Gemini attempts fail, check whether DeepSeek is configured.
5. If DeepSeek is configured, attempt generation using DeepSeek.
6. Allow a maximum of 3 DeepSeek attempts in total.
7. If both providers fail, return a clear error message.

Important:

- Do not retry for every type of error unnecessarily.
- Retry transient errors such as rate limits, temporary network failures and provider errors.
- Do not retry validation errors that cannot be fixed by repeating the same request without a reason.
- Use reasonable delays between retry attempts, preferably exponential backoff.
- Never expose API keys or internal provider errors to the frontend.
- Log useful server-side error information.

If DeepSeek is not configured and Gemini fails after 3 attempts, show a clear message explaining that the fallback provider is not configured.

### LangChain and LangGraph architecture

Use LangChain for model integration and LangGraph for workflow orchestration.

Keep the AI architecture modular.

For example, separate:

- Gemini model configuration.
- DeepSeek model configuration.
- Model selection and fallback logic.
- Blog-generation workflow.
- Output validation.

Do not hardcode the entire workflow around Gemini.

The goal is to make switching or extending the model configuration straightforward in the future without rewriting the blog-generation functionality.

Use a centralized model configuration so the primary and fallback providers can be changed easily.

**Important:** LangGraph must control the retry and fallback workflow. Do not implement an unrelated collection of direct API calls outside the workflow.

## 3. Create the Auto Blog Feature

Create a new admin feature inside:

`app/admin/auto-blog/`

Use existing Next.js App Router conventions and TypeScript.

The page should be simple.

It should contain:

1. A text area where I can write my raw ideas.
2. A `Generate Content` button.
3. A loading state while Gemini or DeepSeek generates content.
4. A generated-content result or success state.
5. A clear indication of which AI provider successfully generated the content, if useful.

Example input:

"Today I worked on a website redesign. I improved the homepage, added new service sections and optimized the website experience. Write a blog about this work."

I should be able to write anything in my own words. The AI should understand my ideas and turn them into a properly structured blog post.

Do not build an unnecessarily complicated dashboard.

## 4. Existing Blog Schema — Absolutely No Changes

**CRITICAL REQUIREMENT:**

The existing blog schema is located at:

`lib/blog.ts`

Read this file carefully.

- Do not modify it.
- Do not add fields.
- Do not remove fields.
- Do not rename existing properties.
- Do not change existing types.
- Do not create a replacement schema.
- Do not introduce a separate blog data structure.

The generated AI content must match the existing schema exactly.

Use TypeScript to validate and map the generated result into the existing blog structure.

If Gemini or DeepSeek returns an incorrect structure, validate and correct the output before saving it.

The AI must work according to my existing schema, not the other way around.

Both providers must return the same output structure.

Do not create separate output schemas for Gemini and DeepSeek.

## 5. Existing Edit Post Workflow

The existing admin blog editor is:

`/admin/edit-post`

This functionality must remain unchanged.

When I click `Generate Content`:

1. My raw ideas go to the LangGraph workflow.
2. Gemini generates the blog content.
3. If Gemini fails after 3 attempts, DeepSeek is used if configured.
4. The generated content is validated against `lib/blog.ts`.
5. The generated blog is passed into the existing blog creation/editing workflow.
6. I should be able to find and edit the generated post using the existing `/admin/edit-post` functionality.

Do not redesign or modify the existing edit-post page.

Do not change the existing database structure or blog publishing workflow.

First investigate how existing posts are created and how the editor retrieves them. Reuse that exact mechanism.

## 6. Blog Content Generation Skill

Create a new skill inside:

`.agents/skills/personal-blog-writer/SKILL.md`

Before creating it, inspect the existing `.agents/` skill conventions and follow the same structure.

This skill should contain concise, practical blog-writing instructions.

### Content structure

- SEO-friendly H1 heading.
- Short introduction.
- Properly organized H2 and H3 headings.
- Short, readable paragraphs.
- Relevant bullet points where necessary.
- Natural keyword placement.
- Useful meta title and meta description, according to the existing schema.
- Proper conclusion.
- Frequently Asked Questions (FAQs) at the end.

### Content guidelines

- Write naturally, like a human.
- Avoid unnecessary keyword stuffing.
- Avoid repetitive sentences.
- Keep headings meaningful and concise.
- Keep paragraphs readable.
- Do not invent facts, statistics or experiences.
- Generate FAQs from the actual topic and information provided.
- Do not add irrelevant sections just to increase word count.
- Follow the existing blog schema.
- Keep content focused and avoid unnecessarily long articles.

### Image instructions

The generated blog may have image-related fields according to the existing schema.

However:

- Never generate images using AI.
- Never create image URLs.
- Never upload images.
- Keep the image field `null` wherever the existing schema permits it.
- I will manually add the image later through the existing edit-post page.
- Preserve the existing Cloudinary image-upload functionality.

## 7. Existing SEO Skills

Before implementing the content-generation workflow, read and use my existing:

- `/seo`
- `/seo-content`

These skills already contain my SEO requirements.

Use them together with the new personal blog-writing skill.

Do not duplicate huge SEO instructions inside the LangGraph code.

The new skill should be concise and focused on my personal blog-writing requirements.

On the first generation request, the workflow must apply the relevant instructions from these skills.

If the skill-loading mechanism is not available at runtime, explain how you will make these instructions available to the generation workflow.

Do not pretend that reading a local skill file automatically sends it to Gemini.

## 8. LangGraph Workflow

Keep the workflow simple and avoid unnecessary AI calls.

Suggested flow:

1. Receive my raw ideas.
2. Load the relevant writing and SEO instructions.
3. Select Gemini as the primary model.
4. Generate structured blog content.
5. Retry Gemini up to 3 total attempts for eligible transient failures.
6. If Gemini fails, check whether DeepSeek is configured.
7. If configured, retry DeepSeek up to 3 total attempts for eligible transient failures.
8. Validate the generated content against the existing blog schema.
9. Save or pass the result through the existing blog creation mechanism.
10. Make the post available in the existing edit-post workflow.

Prefer one well-designed generation call per attempt rather than multiple unnecessary AI calls.

Use deterministic validation wherever possible instead of asking AI to perform tasks that TypeScript can handle.

Do not generate separate content through both models when Gemini succeeds.

## 9. Technical Requirements

- TypeScript only.
- Next.js App Router conventions.
- React and TSX for the interface.
- LangChain for both Gemini and DeepSeek model integration.
- LangGraph for workflow orchestration.
- Use existing project architecture and naming conventions.
- Keep server-side AI operations secure.
- Never expose API keys to client components.
- Handle errors properly.
- Add appropriate loading and success states.
- Avoid unnecessary dependencies.
- Avoid unnecessary new files.
- Reuse existing utilities and database functions.
- Keep provider configuration centralized.
- Ensure both providers produce identical schema-compatible output.

## 10. Strict Rules — Do Not Break Existing Functionality

Do not:

- Modify `lib/blog.ts`.
- Change the existing blog schema.
- Redesign `/admin/edit-post`.
- Change the existing Cloudinary implementation.
- Change existing blog listing or public blog pages.
- Change existing database structures.
- Replace existing authentication.
- Modify unrelated components or CSS.
- Introduce any AI provider other than Gemini and DeepSeek.
- Generate or upload images.
- Rewrite existing project architecture.

Only implement what is necessary for the Auto Blog Generator.

## 11. Implementation Process

Follow these stages.

### Stage 1 — Inspection

Inspect the existing project, schema, Gemini integration, blog creation mechanism and skills.

### Stage 2 — Plan

Explain:

- Files you intend to create.
- Existing files you need to modify.
- How Gemini, DeepSeek, LangChain and LangGraph will work together.
- The retry and fallback strategy.
- Required environment variables.
- How generated content will enter the existing edit-post workflow.
- How schema compatibility will be guaranteed.
- How existing SEO skills will be loaded.
- Any missing dependencies or configuration.

### Stage 3 — Wait for Approval

Do not make changes until I explicitly say:

`Implement`

### Stage 4 — Implementation

Implement only the approved plan.

### Stage 5 — Verification

Check:

- TypeScript errors.
- Schema compatibility.
- Gemini integration.
- DeepSeek integration when configured.
- Gemini retry behavior (maximum 3 attempts).
- DeepSeek fallback behavior (maximum 3 attempts).
- LangGraph workflow.
- Successful content generation.
- Existing edit-post functionality.
- Image field remains null.
- Existing blog functionality remains intact.
- No API keys exposed to the frontend.

Finally, provide a concise report of changed files and verification results.

**Most important principle: Build the new Auto Blog Generator around my existing project. Never change my existing blog system to accommodate the AI.**