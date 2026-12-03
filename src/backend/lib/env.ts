// Server-only environment helper (BR-18: GEMINI_API_KEY chỉ dùng phía server).

export function getServerEnv() {
  if (typeof window !== "undefined") {
    throw new Error("Server environment cannot be accessed from client code.");
  }

  return {
    geminiApiKey: process.env.GEMINI_API_KEY ?? "",
    geminiModel: process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite",
  };
}
