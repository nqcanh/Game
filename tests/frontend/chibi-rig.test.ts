import { describe, expect, it } from "vitest";
import {
  ACCESSORY_OPTIONS,
  ChibiCharacter,
  DEFAULT_CUSTOMIZATION,
  WEARABLE_OPTIONS,
} from "../../src/frontend/game/chibiCharacter";

describe("ChibiCharacter articulated rig, emotes & wearables", () => {
  it("builds articulated shoulder-pivot arms instead of single floating capsules", () => {
    const chibi = new ChibiCharacter(DEFAULT_CUSTOMIZATION);
    const leftPivot = chibi.group.getObjectByName("leftArmPivot");
    const rightPivot = chibi.group.getObjectByName("rightArmPivot");
    expect(leftPivot).toBeDefined();
    expect(rightPivot).toBeDefined();
    expect(leftPivot?.children.length).toBeGreaterThanOrEqual(3);
    expect(rightPivot?.children.length).toBeGreaterThanOrEqual(3);
  });

  it("supports triggering and updating emotes", () => {
    const chibi = new ChibiCharacter(DEFAULT_CUSTOMIZATION);
    chibi.triggerEmote("wave", 2.0);
    expect(chibi.getActiveEmote()).toBe("wave");
    chibi.updateAnimation(0.5, false, false);
    expect(chibi.getActiveEmote()).toBe("wave");
    chibi.updateAnimation(2.0, false, false);
    expect(chibi.getActiveEmote()).toBe("idle");
  });

  it("exposes wearable shop options and applies them safely", () => {
    expect(WEARABLE_OPTIONS.map((w) => w.id)).toEqual(
      expect.arrayContaining(["subway-cap", "backpack", "barista-apron"]),
    );
    expect(ACCESSORY_OPTIONS.length).toBeGreaterThan(0);
    const chibi = new ChibiCharacter({
      ...DEFAULT_CUSTOMIZATION,
      equippedWearables: ["subway-cap", "backpack"],
    });
    expect(chibi.group.getObjectByName("wearable-subway-cap")).toBeDefined();
    expect(chibi.group.getObjectByName("wearable-backpack")).toBeDefined();
  });
});
