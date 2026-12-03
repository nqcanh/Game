import { NextRequest } from "next/server";
import { synthesizeTts } from "@/backend/services/reading.service";
import type { TtsRequestDto } from "@/shared/types/api";

// Thin Route Handler: proxy TTS sang backend service.
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as TtsRequestDto | null;
  if (!body) {
    return new Response("Invalid JSON payload", { status: 400 });
  }
  return synthesizeTts(body);
}
