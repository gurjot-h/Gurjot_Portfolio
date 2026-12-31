"use client";
// The starry background behind every page. When you switch pages the stars drift
// sideways and settle; the page content itself doesn't move.
// Direction follows the nav order: later pages move forward, earlier ones move back.
// The stars themselves are drawn in globals.css (.stars). Home's 3D stars drift in hub/Starfield.tsx.
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { projects } from "@/content";
import { starDrift } from "./hub/store";

// ✏️ Tweak the drift here. The near layer moves further than the far one, for depth.
const DURATION = 1000; // ms
const LAYERS = [
  { className: "stars stars--far", tile: 620, distance: 130 }, // px; keep distance under half the tile
  { className: "stars stars--near", tile: 470, distance: 220 },
];

const ORDER = ["/", "/about", "/projects", "/skills", "/blueprint", "/contact"];
function position(path: string) {
  const i = projects.findIndex((p) => path === `/projects/${p.slug}`);
  return i >= 0 ? 2 + (i + 1) / 10 : ORDER.indexOf(path); // project pages sit just after Projects
}

export function SpaceBackground() {
  const path = usePathname();
  const previous = useRef(path);
  const layers = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (previous.current === path) return;
    const dir = position(path) < position(previous.current) ? -1 : 1;
    previous.current = path;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { starDrift.dir = 0; return; }
    starDrift.dir = dir;
    LAYERS.forEach(({ tile, distance }, i) => {
      const el = layers.current[i];
      if (!el) return;
      // Carry on from wherever the stars are now, even mid-drift. The pattern repeats
      // every tile, so jumping by a whole tile is invisible and we never run out of sky.
      const now = new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
      const from = now - tile * Math.floor(now / tile + 1.5);
      const to = from - dir * distance;
      el.getAnimations().forEach((a) => a.cancel());
      el.style.transform = `translateX(${to}px)`;
      el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: DURATION, easing: "cubic-bezier(0.22, 0.8, 0.3, 1)" });
    });
  }, [path]);

  return (
    <div className="stars-box" aria-hidden>
      {LAYERS.map(({ className, tile }, i) => (
        <div key={className} ref={(el) => { layers.current[i] = el; }} className={className} style={{ width: `calc(100% + ${tile * 2}px)`, transform: `translateX(${-tile}px)` }} />
      ))}
    </div>
  );
}
