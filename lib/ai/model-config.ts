export type AiProvider = "gemini" | "deepseek";

export const AI_MODEL_CONFIG = {
  gemini: {
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
  },
  deepseek: {
    model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
    baseUrl: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
  },
  maxAttempts: {
    gemini: 3,
    deepseek: 3,
  },
} as const;

export function getGeminiApiKey(): string | undefined {
  return (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY
  );
}

export function getDeepSeekApiKey(): string | undefined {
  return process.env.DEEPSEEK_API_KEY;
}
