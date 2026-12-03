import { describe, expect, it } from "vitest";
import { validateJobCompletion, validatePurchase } from "../../src/backend/domain/economy";

describe("Server-authoritative city economy rules", () => {
  it("rejects purchase when coins are insufficient or wearable already owned", () => {
    const poor = validatePurchase(20, "item-subway-cap", []);
    expect(poor.ok).toBe(false);

    const dup = validatePurchase(200, "item-subway-cap", ["item-subway-cap"]);
    expect(dup.ok).toBe(false);

    const ok = validatePurchase(100, "item-subway-cap", []);
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.nextCoins).toBe(40);
  });

  it("enforces job cooldowns before minting coins", () => {
    const first = validateJobCompletion("delivery", null, 100_000);
    expect(first.ok).toBe(true);

    const tooFast = validateJobCompletion("delivery", 100_000, 105_000);
    expect(tooFast.ok).toBe(false);
    if (!tooFast.ok) expect(tooFast.retryAfterSec).toBe(10);

    const afterCooldown = validateJobCompletion("delivery", 100_000, 120_000);
    expect(afterCooldown.ok).toBe(true);
  });
});
