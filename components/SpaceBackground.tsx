"use client";
// The starry background behind every page. When you switch pages the stars drift
// sideways and settle; the page content itself doesn't move.
// Direction follows the nav order: later pages move forward, earlier ones move back.
// The further apart the two tabs are, the further the stars travel.
// The stars themselves are drawn in globals.css (.stars). Home's 3D stars drift in hub/Starfield.tsx.
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { projects } from "@/content";
import { starDrift } from "./hub/store";

// ✏️ Tweak the drift here. The near layer moves further than the far one, for depth.
const DURATION = 1000; // ms, for neighbouring tabs
const EXTRA_DURATION = 110; // ms added per extra tab
const EXTRA_TRAVEL = 0.75; // each extra tab adds this much of the base distance
const LAYERS = [
  { className: "stars stars--far", tile: 620, distance: 105 }, // distance = px moved between neighbouring tabs
  { className: "stars stars--near", tile: 470, distance: 180 },
];

const ORDER = ["/", "/about", "/projects", "/skills", "/blueprint", "/contact"];
const travel = (steps: number) => 1 + EXTRA_TRAVEL * (steps - 1);
/** Spare tiles kept on each side so the longest trip never runs out of stars. */
const spare = (tile: number, distance: number) => Math.ceil((distance * travel(ORDER.length - 1)) / tile);

function position(path: string) {
  const i = projects.findIndex((p) => path === `/projects/${p.slug}`);
  return i >= 0 ? 2 + (i + 1) / 10 : ORDER.indexOf(path); // project pages sit just after Projects
}

export function SpaceBackground() {
  const path = usePathname();
  const previous = useRef(path);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const moves = useRef<(Animation | undefined)[]>([]);

  useLayoutEffect(() => {
    if (previous.current === path) return;
    const change = position(path) - position(previous.current);
    const steps = Math.max(1, Math.abs(change));
    const amount = (change < 0 ? -1 : 1) * travel(steps);
    previous.current = path;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { starDrift.amount = 0; return; }
    starDrift.amount = amount;
    LAYERS.forEach(({ tile, distance }, i) => {
      const el = layers.current[i];
      if (!el) return;
      // Carry on from wherever the stars are now, even mid-drift. The pattern repeats
      // every tile, so jumping by a whole tile is invisible and we never run out of sky.
      const now = new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
      const from = now - tile * (Math.floor(now / tile) + spare(tile, distance) + 1);
      const to = from - amount * distance;
      moves.current[i]?.cancel(); // only our own move: the slow constant drift (globals.css) keeps going
      el.style.transform = `translateX(${to}px)`;
      moves.current[i] = el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: DURATION + EXTRA_DURATION * (steps - 1), easing: "cubic-bezier(0.22, 0.8, 0.3, 1)" });
    });
  }, [path]);

  return (
    <div className="stars-box" aria-hidden>
      {LAYERS.map(({ className, tile, distance }, i) => (
        <div key={className} ref={(el) => { layers.current[i] = el; }} className={className} style={{ width: `calc(100% + ${tile * (2 * spare(tile, distance) + 2)}px)`, transform: `translateX(${-tile * (spare(tile, distance) + 1)}px)` }} />
      ))}
    </div>
  );
}
