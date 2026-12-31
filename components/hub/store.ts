// Tiny shared state between the HTML controls and the 3D scene (no extra libraries).

/** Arrow buttons / keys push impulses here; the asteroid consumes them each frame. */
export const asteroidInput = {
  pending: { x: 0, y: 0 },
  push(dx: number, dy: number) {
    this.pending.x += dx;
    this.pending.y += dy;
  },
  take() {
    const p = { ...this.pending };
    this.pending.x = 0;
    this.pending.y = 0;
    return p;
  },
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Which way the stars last drifted on a page change: 1 forward, -1 back, 0 not yet. */
export const starDrift = { dir: 0 };
