"use client";
// Each skill group is drawn as a constellation. Hovering a skill (star or chip)
// lights up its star and shows which projects used it.
import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "./Reveal";

type Group = { name: string; skills: { name: string; projects: { slug: string; title: string }[] }[] };

function layout(n: number, seed: number) {
  // deterministic scattered points inside a 300×200 box, joined in order
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, (_, i) => ({ x: 30 + (i / Math.max(1, n - 1)) * 240 + (rnd() - 0.5) * 30, y: 40 + rnd() * 120 }));
}

export function Constellations({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState<string | null>(null);
  const pts = useMemo(() => groups.map((g, i) => layout(g.skills.length, i + 3)), [groups]);
  return (
    <div className="stack" style={{ gap: 96 }}>
      {groups.map((g, gi) => (
        <Reveal key={g.name}>
          <section className="grid-2" style={{ gap: 48, alignItems: "center" }}>
            <svg viewBox="0 0 300 200" role="img" aria-label={`${g.name} constellation`} style={{ width: "100%", overflow: "visible" }}>
              <polyline points={pts[gi].map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="var(--color-border-default)" strokeWidth="0.8" strokeDasharray="2 4" />
              {g.skills.map((s, i) => {
                const on = active === s.name;
                return (
                  <g key={s.name} onMouseEnter={() => setActive(s.name)} onMouseLeave={() => setActive(null)} style={{ cursor: "default" }}>
                    <circle cx={pts[gi][i].x} cy={pts[gi][i].y} r={on ? 7 : 3.2} fill={on ? "var(--color-accent-primary)" : "var(--color-text-primary)"} style={{ transition: "all 200ms ease", filter: `drop-shadow(0 0 ${on ? 8 : 3}px ${on ? "var(--color-accent-primary)" : "#fff"})` }} />
                    <text x={pts[gi][i].x} y={pts[gi][i].y + 18} textAnchor="middle" fontSize="7" letterSpacing="1" fill={on ? "var(--color-text-primary)" : "var(--color-text-tertiary)"} style={{ fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>{s.name}</text>
                  </g>
                );
              })}
            </svg>
            <div style={{ display: "grid", gap: 20 }}>
              <h2 className="h2">{g.name}</h2>
              <ul className="chips" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {g.skills.map((s) => (
                  <li key={s.name} onMouseEnter={() => setActive(s.name)} onMouseLeave={() => setActive(null)}>
                    <span className={`chip ${active === s.name ? "chip--accent" : ""}`} tabIndex={0} onFocus={() => setActive(s.name)} onBlur={() => setActive(null)}>{s.name}</span>
                  </li>
                ))}
              </ul>
              <p className="body-s" aria-live="polite" style={{ minHeight: 24 }}>
                {(() => {
                  const s = g.skills.find((x) => x.name === active);
                  if (!s) return "Hover a star to see where I used it.";
                  if (!s.projects.length) return `${s.name} — used across my coursework.`;
                  return <>Used in {s.projects.map((p, i) => <span key={p.slug}>{i > 0 && ", "}<Link href={`/projects/${p.slug}`} style={{ color: "var(--color-text-accent)" }}>{p.title}</Link></span>)}</>;
                })()}
              </p>
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
