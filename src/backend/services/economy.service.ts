import { validateJobCompletion, validatePurchase } from "@/backend/domain/economy";
import { createSupabaseAdmin } from "@/backend/lib/supabase";
import type { CityJobId } from "@/shared/types/game";

export async function getOrCreatePlayer(userId: string) {
  const admin = createSupabaseAdmin();
  const { data: existing } = await admin
    .from("players")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (existing) {
    const { data: items } = await admin
      .from("inventory_items")
      .select("item_id, name, kind, quantity, wearable_id")
      .eq("player_id", userId);
    return { player: existing, inventory: items ?? [] };
  }

  const { data: created, error } = await admin
    .from("players")
    .insert({ id: userId, display_name: "Cư dân mới", job_title: "Cư dân mới", coins: 50 })
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return { player: created, inventory: [] };
}

export async function updatePlayerProfile(
  userId: string,
  patch: { display_name?: string; customization?: Record<string, unknown> },
) {
  const admin = createSupabaseAdmin();
  await getOrCreatePlayer(userId);
  const { data, error } = await admin
    .from("players")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", userId)
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function purchaseCityItem(userId: string, itemId: string) {
  const admin = createSupabaseAdmin();
  const { player, inventory } = await getOrCreatePlayer(userId);
  const ownedWearables = inventory.filter((i) => i.kind === "wearable").map((i) => i.item_id);

  const check = validatePurchase(player.coins, itemId, ownedWearables);
  if (!check.ok) {
    return { ok: false as const, error: check.error };
  }

  const { error: coinErr } = await admin
    .from("players")
    .update({ coins: check.nextCoins, updated_at: new Date().toISOString() })
    .eq("id", userId);
  if (coinErr) throw new Error(coinErr.message);

  const existing = inventory.find((i) => i.item_id === itemId);
  if (existing) {
    await admin
      .from("inventory_items")
      .update({ quantity: existing.quantity + 1 })
      .eq("player_id", userId)
      .eq("item_id", itemId);
  } else {
    await admin.from("inventory_items").insert({
      player_id: userId,
      item_id: check.item.id,
      name: check.item.name,
      kind: check.item.kind,
      quantity: 1,
      wearable_id: check.item.wearableId ?? null,
    });
  }

  const refreshed = await getOrCreatePlayer(userId);
  return { ok: true as const, coins: refreshed.player.coins, inventory: refreshed.inventory };
}

export async function completeCityJob(userId: string, jobId: CityJobId) {
  const admin = createSupabaseAdmin();
  const { player } = await getOrCreatePlayer(userId);

  const { data: lastLog } = await admin
    .from("job_logs")
    .select("completed_at")
    .eq("player_id", userId)
    .eq("job_id", jobId)
    .order("completed_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const lastMs = lastLog ? new Date(lastLog.completed_at).getTime() : null;
  const check = validateJobCompletion(jobId, lastMs, Date.now());
  if (!check.ok) {
    return { ok: false as const, error: check.error };
  }

  const nextCoins = player.coins + check.job.reward;
  await admin
    .from("players")
    .update({
      coins: nextCoins,
      job_title: check.job.roleTitle,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  await admin.from("job_logs").insert({
    player_id: userId,
    job_id: check.job.id,
    reward: check.job.reward,
  });

  return {
    ok: true as const,
    coins: nextCoins,
    jobTitle: check.job.roleTitle,
    reward: check.job.reward,
  };
}
