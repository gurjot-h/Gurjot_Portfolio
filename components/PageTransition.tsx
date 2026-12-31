"use client";
// Light-speed page transition: the old page slides off sideways, the new one
// slides in, and a few thin star streaks rush past behind them. The nav stays put.
// Direction follows the nav order: later pages move forward, earlier ones move back.
// The slide itself is styled in globals.css ("Page transition").
import { ViewTransition, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { projects } from "@/content";

// ✏️ Tweak the streaks here. STREAKS = 0 leaves just the slide.
const STREAKS = 26;
const DURATION = 560; // ms
const BRIGHTNESS = 0.5; // 0–1

const ORDER = ["/", "/about", "/projects", "/skills", "/blueprint", "/contact"];
function position(path: string) {
  const i = projects.findIndex((p) => path === `/projects/${p.slug}`);
  return i >= 0 ? 2 + (i + 1) / 10 : ORDER.indexOf(path); // project pages sit just after Projects
}

function drawStreaks(box: HTMLElement, dir: 1 | -1) {
  box.replaceChildren();
  for (let i = 0; i < STREAKS; i++) {
    const el = document.createElement("span");
    const depth = Math.random(); // nearer streaks are longer, brighter and faster
    const width = 90 + depth * 260;
    const color = i % 9 === 0 ? "var(--color-accent-primary)" : i % 4 === 0 ? "var(--color-accent-signal)" : "#fff";
    el.style.cssText = `position:absolute;top:${((i + Math.random()) / STREAKS) * 100}%;left:${Math.random() * 100}%;width:${width}px;height:${depth > 0.7 ? 1.5 : 1}px;border-radius:9px;opacity:0;background:linear-gradient(${dir > 0 ? 90 : 270}deg, ${color}, transparent)`;
    box.append(el);
    const travel = -dir * (25 + depth * 45);
    const peak = BRIGHTNESS * (0.35 + depth * 0.65);
    el.animate(
      [
        { transform: `translateX(${-travel / 2}vw) scaleX(0.05)`, opacity: 0 },
        { transform: "translateX(0) scaleX(1)", opacity: peak, offset: 0.45 },
        { transform: `translateX(${travel / 2}vw) scaleX(0.15)`, opacity: 0 },
      ],
      { duration: DURATION * (1.1 - depth * 0.2), easing: "cubic-bezier(0.4, 0, 0.3, 1)" }
    ).onfinish = () => el.remove();
  }
}

export function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  const previous = useRef(path);
  const usedBrowserBack = useRef(false);
  const streaks = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPop = () => { usedBrowserBack.current = true; };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === path) return;
    const dir = position(path) < position(previous.current) ? -1 : 1;
    previous.current = path;
    const fromHistory = usedBrowserBack.current;
    usedBrowserBack.current = false;
    document.documentElement.style.setProperty("--warp-dir", String(dir));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (streaks.current) drawStreaks(streaks.current, dir);
    // The browser's own back/forward buttons can't slide pages, so fade in instead.
    if (fromHistory) page.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
  }, [path]);

  return (
    <>
      <div ref={streaks} aria-hidden style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }} />
      <ViewTransition key={path} enter="warp" exit="warp" default="none">
        <div ref={page} style={{ minHeight: "100svh" }}>{children}</div>
      </ViewTransition>
    </>
  );
}
