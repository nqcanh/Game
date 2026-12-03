import { GoogleGenAI } from "@google/genai";
import { getServerEnv } from "../lib/env";

const MAX_RETRY = 2; // BR-17
const REQUEST_TIMEOUT_MS = 15_000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function isNonRetryableError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes("MISSING_GEMINI_API_KEY")) return true;
  if (/\b(400|401|403|404)\b/.test(msg)) return true;
  return false;
}

/** Stream text từ Gemini. Chỉ chạy phía server (BR-18). */
export async function* streamGemini(system: string, prompt: string): AsyncGenerator<string> {
  const { geminiApiKey, geminiModel } = getServerEnv();
  if (!geminiApiKey) throw new Error("MISSING_GEMINI_API_KEY");

  const ai = new GoogleGenAI({ apiKey: geminiApiKey });
  let lastErr: unknown;

  for (let attempt = 0; attempt <= MAX_RETRY; attempt++) {
    let started = false;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(new Error("GEMINI_TIMEOUT")), REQUEST_TIMEOUT_MS);

    try {
      const stream = await ai.models.generateContentStream({
        model: geminiModel,
        contents: prompt,
        config: {
          systemInstruction: system,
          temperature: 0.8,
          abortSignal: ctrl.signal,
        },
      });
      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          started = true;
          yield text;
        }
      }
      clearTimeout(timer);
      return;
    } catch (e) {
      clearTimeout(timer);
      lastErr = e;
      if (started || isNonRetryableError(e)) throw e;
      await sleep(500 * (attempt + 1));
    }
  }
  throw lastErr;
}
