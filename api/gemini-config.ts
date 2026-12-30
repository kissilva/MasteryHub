/**
 * Centralized Gemini API configuration for server-side evaluation.
 * Never import this file from client bundles; GEMINI_API_KEY must remain server-only.
 */

export const DEFAULT_GEMINI_EVALUATION_MODEL = "gemini-3.8-flash";
export const GEMINI_REQUEST_TIMEOUT_MS = 20_000;

const SAFE_MODEL_NAME_REGEX = /^[a-z0-9][a-z0-9.-]{1,63}$/i;

export function getGeminiEvaluationModel(): string {
  const configured = process.env.GEMINI_EVALUATION_MODEL?.trim();
  if (configured && SAFE_MODEL_NAME_REGEX.test(configured)) {
    return configured;
  }
  return DEFAULT_GEMINI_EVALUATION_MODEL;
}

export function buildGeminiGenerateContentUrl(model: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;
}
