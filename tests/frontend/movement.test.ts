import { describe, expect, it } from "vitest";
import {
  computeCameraRelativeMove,
  clampOrbitPitch,
} from "../../src/frontend/game/movement";

describe("Camera-relative movement & orbit pitch", () => {
  it("maps forward input (W / up) along camera forward when yaw = 0", () => {
    const { dx, dz } = computeCameraRelativeMove(0, -1, 0);
    expect(dx).toBeCloseTo(0, 5);
    expect(dz).toBeCloseTo(-1, 5);
  });

  it("rotates movement vector by cameraYaw = PI/2", () => {
    const { dx, dz } = computeCameraRelativeMove(0, -1, Math.PI / 2);
    expect(dx).toBeCloseTo(-1, 5);
    expect(dz).toBeCloseTo(0, 5);
  });

  it("clamps orbit pitch safely above ground and below overhead cap", () => {
    expect(clampOrbitPitch(-1)).toBeGreaterThanOrEqual(0.12);
    expect(clampOrbitPitch(3)).toBeLessThanOrEqual(1.15);
  });
});
