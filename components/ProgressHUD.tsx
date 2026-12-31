"use client";
// Section progress rail for case study pages.
// - Highlights the section currently in view (scroll-spy) and the
//   glowing dot slides down to it as you scroll.
// - A thin track fills from top to bottom with overall scroll progress.
// - Hover / focus reveals the section name; click smooth-scrolls there.
//
// Usage:
//   <ProgressHUD sections={[{ id: "snapshot", label: "Snapshot" }, ...]} />
//   ...and give each <section id="snapshot"> a matching id.
//
// Requires: npm i motion

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

type Section = { id: string; label: string };

export function ProgressHUD({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  // overall page progress for the track fill
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // scroll-spy: a section is "active" when it crosses the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

  return (
    <nav
      aria-label="Case study sections"
      style={{ position: "fixed", right: 20, top: "50%", transform: "translateY(-50%)", zIndex: 40 }}
    >
      {/* track */}
      <div
        aria-hidden
        style={{
          position: "absolute", right: 3.5, top: 6, bottom: 6, width: 1,
          background: "var(--color-border-subtle)",
        }}
      >
        <motion.div
          style={{
            originY: 0, scaleY: fill, width: "100%", height: "100%",
            background: "linear-gradient(var(--color-accent-signal), var(--color-accent-primary))",
          }}
        />
      </div>

      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 18 }}>
        {sections.map((s, i) => {
          const isActive = s.id === active;
          const showLabel = hovered === s.id;
          return (
            <li key={s.id}>
              <button
                onClick={() => go(s.id)}
                onMouseEnter={() => setHovered(s.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(s.id)}
                onBlur={() => setHovered(null)}
                aria-current={isActive ? "true" : undefined}
                style={{
                  position: "relative", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12,
                  background: "none", border: 0, padding: 0, cursor: "pointer",
                  font: "500 13px/1 'JetBrains Mono', monospace", letterSpacing: "0.16em", textTransform: "uppercase",
                  color: isActive ? "var(--color-text-accent)" : "var(--color-text-tertiary)",
                  transition: "color 200ms ease",
                }}
              >
                {/* label slides in from the right on hover / when active */}
                <motion.span
                  initial={false}
                  animate={{ opacity: showLabel ? 1 : 0, x: showLabel ? 0 : 8 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
                  style={{
                    position: "absolute", right: "calc(100% + 10px)", whiteSpace: "nowrap", pointerEvents: "none",
                    padding: "6px 10px", borderRadius: 999, color: "var(--color-text-primary)",
                    background: "color-mix(in srgb, var(--color-bg-base) 70%, transparent)",
                    border: "1px solid var(--color-border-subtle)", backdropFilter: "blur(10px)",
                  }}
                >
                  {s.label}
                </motion.span>
                <span>{String(i + 1).padStart(2, "0")}</span>

                {/* dot slot — the glowing active dot glides between slots */}
                <span style={{ position: "relative", width: 8, height: 8 }}>
                  <span
                    style={{
                      position: "absolute", inset: 0, borderRadius: 999,
                      background: "var(--color-border-default)",
                    }}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="hud-active-dot"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      style={{
                        position: "absolute", inset: -1, borderRadius: 999,
                        background: "var(--color-accent-primary)",
                        boxShadow: "0 0 10px var(--color-accent-primary)",
                      }}
                    />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
