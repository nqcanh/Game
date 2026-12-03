import { NextResponse } from "next/server";
import { isSupabaseConfigured, verifySupabaseUser } from "@/backend/lib/supabase";
import { completeCityJob, purchaseCityItem } from "@/backend/services/economy.service";
import type { CityJobId } from "@/shared/types/game";

export async function POST(req: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ offline: true }, { status: 200 });
  }
  const userId = await verifySupabaseUser(req.headers.get("authorization"));
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as
    | { action: "buy"; itemId: string }
    | { action: "job"; jobId: CityJobId };

  if (body.action === "buy") {
    const res = await purchaseCityItem(userId, body.itemId);
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  }
  if (body.action === "job") {
    const res = await completeCityJob(userId, body.jobId);
    return NextResponse.json(res, { status: res.ok ? 200 : 429 });
  }
  return NextResponse.json({ ok: false, error: "Invalid action" }, { status: 400 });
}
