import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import { AI_MODEL_CONFIG, getDeepSeekApiKey, getGeminiApiKey } from "./model-config";
import { GeneratedBlog, parseAndValidateBlog } from "./blog-output";
import { loadBlogWritingInstructions } from "./blog-writing-skills";

type WorkflowState = {
  rawIdeas: string;
  geminiText: string;
  deepseekText: string;
  geminiAttempts: number;
  deepseekAttempts: number;
  geminiError: string;
  deepseekError: string;
  provider: "gemini" | "deepseek" | null;
  result: GeneratedBlog | null;
  error: string | null;
};

const WorkflowAnnotation = Annotation.Root({
  rawIdeas: Annotation<string>,
  geminiText: Annotation<string>,
  deepseekText: Annotation<string>,
  geminiAttempts: Annotation<number>,
  deepseekAttempts: Annotation<number>,
  geminiError: Annotation<string>,
  deepseekError: Annotation<string>,
  provider: Annotation<"gemini" | "deepseek" | null>,
  result: Annotation<GeneratedBlog | null>,
  error: Annotation<string | null>,
});

function extractText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object" && "text" in part) {
          return String((part as { text?: unknown }).text || "");
        }
        return "";
      })
      .join("");
  }
  return "";
}

function getErrorStatus(error: unknown): number | undefined {
  if (!error || typeof error !== "object") return undefined;
  const candidate = error as {
    status?: number;
    statusCode?: number;
    response?: { status?: number };
  };
  return candidate.status || candidate.statusCode || candidate.response?.status;
}

function isTransientError(error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status === 408 || status === 429 || (status !== undefined && status >= 500)) {
    return true;
  }
  if (!error || typeof error !== "object") return false;
  const candidate = error as { code?: string; name?: string; message?: string };
  return (
    candidate.code === "ECONNRESET" ||
    candidate.code === "ETIMEDOUT" ||
    candidate.code === "ENOTFOUND" ||
    candidate.code === "ECONNREFUSED" ||
    candidate.name === "TimeoutError" ||
    /network|timeout|temporarily unavailable|provider/i.test(candidate.message || "")
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function createPrompt(rawIdeas: string): Promise<string> {
  const skillInstructions = await loadBlogWritingInstructions();
  const currentDate = new Date().toISOString().slice(0, 10);

  return `You are generating a blog post for the existing Next.js portfolio CMS.

Return exactly one valid JSON object. Do not wrap it in markdown.
Use this exact shape:
{
  "post": {
    "metadata": {
      "slug": "kebab-case-slug",
      "title": "SEO title",
      "primaryKeyword": "primary keyword",
      "contentType": "pillar|supporting|standalone",
      "pillarSlug": null,
      "relatedSlugs": [],
      "tldr": "short summary",
      "category": "Website Cost & ROI",
      "tags": ["tag"],
      "publishDate": "${currentDate}",
      "readTimeMinutes": 6,
      "featuredImage": null,
      "summary": "meta-style summary",
      "author": {
        "name": "Shivansh Singh",
        "url": "https://webcontractor.in/about"
      }
    },
    "body": [
      {"type":"heading","level":1,"text":"H1 heading"},
      {"type":"paragraph","text":"Introduction"},
      {"type":"heading","level":2,"text":"Section heading"},
      {"type":"paragraph","text":"Section paragraph"},
      {"type":"list","items":["Useful point"]}
    ]
  }
}

Use only heading, paragraph, and list body blocks.
Include FAQs as a final H2 heading and H3/question plus paragraph/answer pairs.
Never invent facts, statistics, personal experiences, or citations.
Never generate image URLs. Set featuredImage to null.

${skillInstructions}

Raw ideas:
${rawIdeas}`;
}

async function geminiNode(state: WorkflowState) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      geminiAttempts: 0,
      geminiError: "Gemini is not configured.",
    };
  }

  const model = new ChatGoogleGenerativeAI({
    model: AI_MODEL_CONFIG.gemini.model,
    apiKey,
    temperature: 0.4,
    maxOutputTokens: 12000,
    maxRetries: 0,
  });
  const prompt = await createPrompt(state.rawIdeas);

  for (let attempt = 1; attempt <= AI_MODEL_CONFIG.maxAttempts.gemini; attempt++) {
    try {
      const response = await model.invoke([
        ["system", "You produce accurate, structured blog JSON for direct CMS editing."],
        ["human", prompt],
      ]);
      const text = extractText(response.content).trim();
      if (!text) throw new Error("The Gemini response was empty.");
      return {
        geminiText: text,
        geminiAttempts: attempt,
        geminiError: "",
      };
    } catch (error) {
      if (!isTransientError(error) || attempt === AI_MODEL_CONFIG.maxAttempts.gemini) {
        return {
          geminiText: "",
          geminiAttempts: attempt,
          geminiError: "Gemini generation failed.",
        };
      }
      await delay(400 * 2 ** (attempt - 1));
    }
  }

  return { geminiText: "", geminiAttempts: 3, geminiError: "Gemini generation failed." };
}

async function deepseekNode(state: WorkflowState) {
  const apiKey = getDeepSeekApiKey();
  if (!apiKey) {
    return {
      deepseekAttempts: 0,
      deepseekError: "DeepSeek fallback is not configured.",
    };
  }

  const model = new ChatOpenAI({
    model: AI_MODEL_CONFIG.deepseek.model,
    apiKey,
    configuration: { baseURL: AI_MODEL_CONFIG.deepseek.baseUrl },
    temperature: 0.4,
    maxRetries: 0,
  });
  const prompt = await createPrompt(state.rawIdeas);

  for (let attempt = 1; attempt <= AI_MODEL_CONFIG.maxAttempts.deepseek; attempt++) {
    try {
      const response = await model.invoke([
        ["system", "You produce accurate, structured blog JSON for direct CMS editing."],
        ["human", prompt],
      ]);
      const text = extractText(response.content).trim();
      if (!text) throw new Error("The DeepSeek response was empty.");
      return {
        deepseekText: text,
        deepseekAttempts: attempt,
        deepseekError: "",
      };
    } catch (error) {
      if (!isTransientError(error) || attempt === AI_MODEL_CONFIG.maxAttempts.deepseek) {
        return {
          deepseekText: "",
          deepseekAttempts: attempt,
          deepseekError: "DeepSeek generation failed.",
        };
      }
      await delay(400 * 2 ** (attempt - 1));
    }
  }

  return { deepseekText: "", deepseekAttempts: 3, deepseekError: "DeepSeek generation failed." };
}

function validateGeminiNode(state: WorkflowState) {
  if (!state.geminiText) {
    return {
      provider: null,
      result: null,
      error: state.geminiError || "Gemini generation failed.",
    };
  }

  try {
    const result = parseAndValidateBlog(state.geminiText);
    return { provider: "gemini" as const, result, error: null };
  } catch {
    return {
      provider: null,
      result: null,
      error: "Gemini returned content that did not match the existing blog schema.",
    };
  }
}

function validateDeepSeekNode(state: WorkflowState) {
  if (!state.deepseekText) {
    return {
      provider: null,
      result: null,
      error: state.deepseekError || "DeepSeek generation failed.",
    };
  }

  try {
    const result = parseAndValidateBlog(state.deepseekText);
    return { provider: "deepseek" as const, result, error: null };
  } catch {
    return {
      provider: null,
      result: null,
      error: "DeepSeek returned content that did not match the existing blog schema.",
    };
  }
}

function routeAfterGemini(state: WorkflowState): "validate-gemini" | "deepseek" | typeof END {
  if (state.geminiText) return "validate-gemini";
  if (getDeepSeekApiKey()) return "deepseek";
  return "validate-gemini";
}

function routeAfterGeminiValidation(state: WorkflowState): "deepseek" | typeof END {
  if (state.result) return END;
  if (getDeepSeekApiKey()) return "deepseek";
  return END;
}

function buildWorkflow() {
  const graph = new StateGraph(WorkflowAnnotation)
    .addNode("gemini", geminiNode)
    .addNode("validate-gemini", validateGeminiNode)
    .addNode("deepseek", deepseekNode)
    .addNode("validate-deepseek", validateDeepSeekNode)
    .addEdge(START, "gemini")
    .addConditionalEdges("gemini", routeAfterGemini)
    .addConditionalEdges("validate-gemini", routeAfterGeminiValidation)
    .addEdge("deepseek", "validate-deepseek")
    .addEdge("validate-deepseek", END);

  return graph.compile();
}

export interface BlogGenerationResponse {
  success: boolean;
  provider?: "gemini" | "deepseek";
  blog?: GeneratedBlog;
  message?: string;
  attempts?: {
    gemini: number;
    deepseek: number;
  };
}

export async function runBlogGeneration(rawIdeas: string): Promise<BlogGenerationResponse> {
  const workflow = buildWorkflow();
  const state = await workflow.invoke({
    rawIdeas,
    geminiText: "",
    deepseekText: "",
    geminiAttempts: 0,
    deepseekAttempts: 0,
    geminiError: "",
    deepseekError: "",
    provider: null,
    result: null,
    error: null,
  });

  if (state.result) {
    return {
      success: true,
      provider: state.provider || undefined,
      blog: state.result,
      attempts: {
        gemini: state.geminiAttempts,
        deepseek: state.deepseekAttempts,
      },
    };
  }

  if (!getDeepSeekApiKey() && state.geminiAttempts >= 3) {
    return {
      success: false,
      message: "Gemini failed after 3 attempts, and the DeepSeek fallback is not configured.",
      attempts: { gemini: state.geminiAttempts, deepseek: 0 },
    };
  }

  return {
    success: false,
    message: state.error || "Blog generation failed.",
    attempts: {
      gemini: state.geminiAttempts,
      deepseek: state.deepseekAttempts,
    },
  };
}
