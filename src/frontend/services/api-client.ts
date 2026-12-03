import type { HealthResponseDto, ReadingRequestDto, TtsRequestDto } from "@/shared/types/api";

// Frontend API client — chỉ giao tiếp với Backend qua HTTP (/api/*).

export async function requestReadingStream(
  payload: ReadingRequestDto,
  signal?: AbortSignal,
): Promise<Response> {
  return fetch("/api/reading", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
}

export async function requestTtsAudio(
  payload: TtsRequestDto,
  signal?: AbortSignal,
): Promise<Response> {
  return fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
}

export async function fetchHealth(): Promise<HealthResponseDto> {
  const res = await fetch("/api/health");
  if (!res.ok) {
    throw new Error(`Health check failed: ${res.status}`);
  }
  return res.json() as Promise<HealthResponseDto>;
}
