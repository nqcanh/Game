export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getAnimDuration(normalSeconds: number): number {
  return prefersReducedMotion() ? Math.min(0.25, normalSeconds * 0.2) : normalSeconds;
}
