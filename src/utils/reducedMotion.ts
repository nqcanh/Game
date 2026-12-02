const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduced = mq.matches;

mq.addEventListener('change', (e) => {
  reduced = e.matches;
});

export function prefersReducedMotion(): boolean {
  return reduced;
}

export function getAnimDuration(normalSeconds: number): number {
  return reduced ? Math.min(0.25, normalSeconds * 0.2) : normalSeconds;
}
