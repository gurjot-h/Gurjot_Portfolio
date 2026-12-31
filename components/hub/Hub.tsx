"use client";
// Home hub wrapper: loads the 3D scene only in the browser, adds the asteroid
// controls, keyboard support, a screen-reader menu and a 2D fallback.
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/content";
import { Planet } from "@/components/Planet";
import { asteroidInput } from "./store";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const destinations = [
  { href: "/about", label: "About — Origin" },
  ...projects.map((p) => ({ href: `/projects/${p.slug}`, label: `${p.title}` })),
  { href: "/skills", label: "Skills — Asteroid" },
  { href: "/blueprint", label: "Blueprint — Station" },
  { href: "/contact", label: "Contact — Signal" },
];

export function Hub() {
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch { setWebgl(false); }
  }, []);

  useEffect(() => {
    const map: Record<string, [number, number]> = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
    const onKey = (e: KeyboardEvent) => {
      const d = map[e.key];
      if (!d || (e.target as HTMLElement)?.closest("input, textarea")) return;
      e.preventDefault();
      asteroidInput.push(d[0], d[1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <h1 className="sr-only">Portfolio home — an interactive solar system</h1>
      <nav className="sr-only" aria-label="Explore">
        <ul>{destinations.map((d) => <li key={d.href}><Link href={d.href}>{d.label}</Link></li>)}</ul>
      </nav>

      <div className="hub" aria-hidden>{webgl && <Scene />}</div>

      {webgl === false && (
        <main className="container" style={{ minHeight: "100svh", display: "grid", alignContent: "center", gap: 40, paddingTop: 140 }}>
          <h2 className="display-l">Signal from deep space</h2>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: 40, flexWrap: "wrap" }}>
            {projects.map((p) => (
              <li key={p.slug}><Link href={`/projects/${p.slug}`} style={{ display: "grid", gap: 12, justifyItems: "center", textDecoration: "none" }}><Planet planet={p.planet} style={{ width: 110 }} /><span className="label-s">{p.title}</span></Link></li>
            ))}
          </ul>
        </main>
      )}

      {webgl && (
        <>
          <p className="hub-hint label-s">Click a world to explore · Hover to inspect</p>
          <div className="pilot" role="group" aria-label="Pilot the asteroid">
            <span className="label-s">Pilot the asteroid</span>
            <button className="pilot__btn" aria-label="Move asteroid up" onClick={() => asteroidInput.push(0, 1)}>↑</button>
            <div className="pilot__row">
              <button className="pilot__btn" aria-label="Move asteroid left" onClick={() => asteroidInput.push(-1, 0)}>←</button>
              <button className="pilot__btn" aria-label="Move asteroid down" onClick={() => asteroidInput.push(0, -1)}>↓</button>
              <button className="pilot__btn" aria-label="Move asteroid right" onClick={() => asteroidInput.push(1, 0)}>→</button>
            </div>
            <span className="label-s">or use arrow keys</span>
          </div>
        </>
      )}
    </>
  );
}
