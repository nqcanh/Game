import { ECONOMY_ITEMS, ECONOMY_JOBS, type CityJobId, type EconomyCatalogEntry, type CityJobEntry } from "@/shared/types/game";

export function validatePurchase(
  coins: number,
  itemId: string,
  ownedWearableIds: string[],
): { ok: true; item: EconomyCatalogEntry; nextCoins: number } | { ok: false; error: string } {
  const item = ECONOMY_ITEMS.find((i) => i.id === itemId);
  if (!item) return { ok: false, error: "Vật phẩm không tồn tại." };
  if (item.kind === "wearable" && ownedWearableIds.includes(item.id)) {
    return { ok: false, error: "Bạn đã sở hữu phụ kiện này." };
  }
  if (coins < item.price) {
    return { ok: false, error: "Không đủ Xu để mua vật phẩm." };
  }
  return { ok: true, item, nextCoins: coins - item.price };
}

export function validateJobCompletion(
  jobId: CityJobId,
  lastCompletedAtMs: number | null,
  nowMs: number,
): { ok: true; job: CityJobEntry } | { ok: false; error: string; retryAfterSec: number } {
  const job = ECONOMY_JOBS.find((j) => j.id === jobId);
  if (!job) return { ok: false, error: "Công việc không hợp lệ.", retryAfterSec: 0 };

  if (lastCompletedAtMs !== null) {
    const elapsed = nowMs - lastCompletedAtMs;
    if (elapsed < job.cooldownMs) {
      const retryAfterSec = Math.ceil((job.cooldownMs - elapsed) / 1000);
      return {
        ok: false,
        error: `Vui lòng đợi ${retryAfterSec}s trước khi nhận lại việc này.`,
        retryAfterSec,
      };
    }
  }
  return { ok: true, job };
}
