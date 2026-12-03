import { NextResponse } from "next/server";
import { isSupabaseConfigured, verifySupabaseUser } from "@/backend/lib/supabase";
import { getOrCreatePlayer, updatePlayerProfile } from "@/backend/services/economy.service";

export async function GET(req: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ offline: true }, { status: 200 });
  }
  const userId = await verifySupabaseUser(req.headers.get("authorization"));
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getOrCreatePlayer(userId);
  return NextResponse.json({ offline: false, ...data });
}

export async function PATCH(req: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ offline: true }, { status: 200 });
  }
  const userId = await verifySupabaseUser(req.headers.get("authorization"));
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as {
    display_name?: string;
    customization?: Record<string, unknown>;
  };
  const updated = await updatePlayerProfile(userId, {
    display_name: typeof body.display_name === "string" ? body.display_name.slice(0, 16) : undefined,
    customization: body.customization,
  });
  return NextResponse.json({ offline: false, player: updated });
}
