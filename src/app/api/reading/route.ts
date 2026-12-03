import { NextRequest } from "next/server";
import { createReadingStream } from "@/backend/services/reading.service";
import type { ReadingRequestDto } from "@/shared/types/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Thin Route Handler: nhận HTTP request → uỷ quyền cho backend service.
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const body = (await req.json().catch(() => null)) as Partial<ReadingRequestDto> | null;
  if (!body) {
    return Response.json({ error: "Yêu cầu không hợp lệ." }, { status: 400 });
  }
  return createReadingStream(body, ip);
}
