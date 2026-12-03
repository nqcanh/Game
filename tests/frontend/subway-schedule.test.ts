import { describe, expect, it } from "vitest";
import { getTrainState, TRAIN_CYCLE_MS } from "../../src/frontend/game/zones/subwaySchedule";

describe("Deterministic Hidden Subway train schedule", () => {
  it("cycles through arriving, boarding, departing, and away deterministically", () => {
    expect(getTrainState(0).phase).toBe("arriving");
    expect(getTrainState(5_000).phase).toBe("boarding");
    expect(getTrainState(18_000).phase).toBe("departing");
    expect(getTrainState(25_000).phase).toBe("away");
    expect(getTrainState(TRAIN_CYCLE_MS).phase).toBe("arriving");
  });

  it("reports positive countdown seconds", () => {
    const state = getTrainState(7_000);
    expect(state.phase).toBe("boarding");
    expect(state.secondsRemaining).toBeGreaterThan(0);
    expect(state.canBoard).toBe(true);
  });
});
