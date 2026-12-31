"use client";
// Draws a detailed planet (Arrakis, Earth) as a lit sphere on a 2D canvas.
// Until it's ready, the CSS planet behind it shows through.
import { useEffect, useRef, useState } from "react";
import { surfaceSampler, type DetailedSurface } from "./planetSurface";

const SIZE = 480;

export function PlanetCanvas({ surface, glow }: { surface: DetailedSurface; glow: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // wait a moment so the page itself appears first
    const id = setTimeout(() => {
      const ctx = ref.current?.getContext("2d");
      if (!ctx) return;
      const sample = surfaceSampler(surface);
      const img = ctx.createImageData(SIZE, SIZE);
      const rim = [1, 3, 5].map((i) => parseInt(glow.slice(i, i + 2), 16));
      const R = SIZE / 2;
      const ct = Math.cos(0.3), st = Math.sin(0.3); // axis tilt
      for (let j = 0; j < SIZE; j++) {
        for (let i = 0; i < SIZE; i++) {
          const x = (i + 0.5 - R) / R, y = (R - j - 0.5) / R;
          const r = Math.hypot(x, y);
          if (r >= 1) continue;
          const z = Math.sqrt(1 - r * r);
          const c = sample(x * ct + y * st, y * ct - x * st, z);
          // light from the upper left, matching the CSS planets
          const light = 0.07 + 1.08 * Math.max(0, x * -0.45 + y * 0.5 + z * 0.74);
          const edge = Math.pow(1 - z, 3) * 0.55 * Math.min(1, light);
          const o = (j * SIZE + i) * 4;
          for (let k = 0; k < 3; k++) img.data[o + k] = c[k] * light + rim[k] * edge;
          img.data[o + 3] = 255 * Math.min(1, (1 - r) * R);
        }
      }
      ctx.putImageData(img, 0, 0);
      setReady(true);
    }, 30);
    return () => clearTimeout(id);
  }, [surface, glow]);

  return (
    <canvas
      ref={ref}
      width={SIZE}
      height={SIZE}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "50%", opacity: ready ? 1 : 0 }}
    />
  );
}
