export function clampOrbitPitch(pitch: number): number {
  return Math.max(0.12, Math.min(1.15, pitch));
}

/**
 * Converts screen-space input (inputX: right+, inputY: down+) into world XZ
 * movement aligned with the camera's horizontal yaw angle.
 */
export function computeCameraRelativeMove(
  inputX: number,
  inputY: number,
  cameraYaw: number,
): { dx: number; dz: number } {
  const len = Math.hypot(inputX, inputY);
  if (len < 1e-4) return { dx: 0, dz: 0 };

  const forwardX = -Math.sin(cameraYaw);
  const forwardZ = -Math.cos(cameraYaw);
  const rightX = Math.cos(cameraYaw);
  const rightZ = -Math.sin(cameraYaw);

  // inputY < 0 means W / Up (forward)
  const forwardAmount = -inputY;
  const rightAmount = inputX;

  return {
    dx: forwardX * forwardAmount + rightX * rightAmount,
    dz: forwardZ * forwardAmount + rightZ * rightAmount,
  };
}
