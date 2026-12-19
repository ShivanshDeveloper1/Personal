import { readFile } from "node:fs/promises";
import path from "node:path";

async function readSkill(relativePath: string): Promise<string> {
  const filePath = path.join(process.cwd(), relativePath);
  const content = await readFile(filePath, "utf8");
  return content.replace(/^---[\s\S]*?---\s*/, "").trim();
}

export async function loadBlogWritingInstructions(): Promise<string> {
  const [seo, seoContent, personalWriter] = await Promise.all([
    readSkill(".agents/skills/seo/SKILL.md"),
    readSkill(".agents/skills/seo-content/SKILL.md"),
    readSkill(".agents/skills/personal-blog-writer/SKILL.md"),
  ]);

  return [
    "## /seo skill instructions",
    seo,
    "## /seo-content skill instructions",
    seoContent,
    "## personal-blog-writer skill instructions",
    personalWriter,
  ].join("\n\n");
}
