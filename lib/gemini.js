import { GoogleGenerativeAI } from "@google/generative-ai";


export const DEFAULT_GEMINI_MODELS = [
  "gemini-2.0-flash",       // most reliable free model — high RPM, stable
  "gemini-2.5-flash-lite",  // fast + low throttling
  "gemini-2.5-flash",       // smartest, often overloaded
  "gemini-2.0-flash-lite",  // last resort, very high quota
];

function getModelChain() {
  const list = process.env.GEMINI_MODELS?.trim();
  if (list) return list.split(",").map((s) => s.trim()).filter(Boolean);
  const single = process.env.GEMINI_MODEL?.trim();
  if (single) return [single, ...DEFAULT_GEMINI_MODELS.filter((m) => m !== single)];
  return DEFAULT_GEMINI_MODELS;
}

function isRetryable(error) {
  const msg = String(error?.message || error || "").toLowerCase();
  return (
    msg.includes("503") ||
    msg.includes("429") ||
    msg.includes("overloaded") ||
    msg.includes("unavailable") ||
    msg.includes("quota") ||
    msg.includes("rate limit") ||
    msg.includes("high demand") ||
    msg.includes("fetch failed")
  );
}

/**
 * Run a Gemini generation with automatic fallback across the model chain.
 * @param {(model: import("@google/generative-ai").GenerativeModel) => Promise<T>} runner
 * @returns {Promise<T>}
 */
export async function withGemini(runner) {
  const key = process.env.GEMINI_API_KEY;
  if (!key?.trim()) {
    throw new Error(
      "GEMINI_API_KEY is missing. Add it to .env — get a free key at https://aistudio.google.com/apikey"
    );
  }

  const chain = getModelChain();
  const genAI = new GoogleGenerativeAI(key);
  let lastError;

  for (const modelName of chain) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      return await runner(model);
    } catch (error) {
      lastError = error;
      if (!isRetryable(error)) {
        throw error;
      }
      console.warn(
        `[gemini] ${modelName} failed (${error?.message?.slice(0, 80)}). Trying next model…`
      );
    }
  }

  throw new Error(
    `All Gemini models are currently rate-limited or unavailable. Tried: ${chain.join(
      ", "
    )}. Try again in a minute, or set GEMINI_MODELS in .env.`
  );
}

/** Back-compat: returns the first model in the chain. Prefer withGemini() for new code. */
export function getGeminiModel() {
  const key = process.env.GEMINI_API_KEY;
  if (!key?.trim()) {
    throw new Error("GEMINI_API_KEY is not set in .env");
  }
  const [first] = getModelChain();
  const genAI = new GoogleGenerativeAI(key);
  return genAI.getGenerativeModel({ model: first });
}

/**
 * Parses a JSON object from Gemini output (handles ```json fences and leading prose).
 */
export function parseJsonObject(text) {
  const cleaned = text.replace(/```(?:json)?\n?/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Model did not return valid JSON");
  }
}

export function devErrorDetail(error) {
  if (process.env.NODE_ENV !== "development" || !error?.message) return "";
  return ` (${error.message})`;
}
