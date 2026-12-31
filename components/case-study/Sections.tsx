// Every section of a case study page. Each reads from the project's content
// file and hides itself when there's nothing to show.
import Link from "next/link";
import type { Project } from "@/content/types";
import { Media } from "@/components/Media";
import { Planet } from "@/components/Planet";
import { Reveal, RevealGroup } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { BeforeAfter, FigmaPrototype, HotspotImage } from "./Interactive";

export const caseStudySections = [
  { id: "snapshot", label: "Snapshot" },
  { id: "brief", label: "Mission Brief" },
  { id: "crew", label: "Crew" },
  { id: "flight-log", label: "Flight Log" },
  { id: "decisions", label: "Decisions" },
  { id: "product", label: "Product" },
  { id: "systems", label: "Systems" },
  { id: "telemetry", label: "Telemetry" },
  { id: "debrief", label: "Debrief" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function SectionHeader({ n, title, intro }: { n: number; title: string; intro?: string }) {
  return (
    <Reveal>
      <div style={{ display: "grid", gap: 12, marginBottom: 40 }}>
        <span className="label">{pad(n)} — {title}</span>
        {intro && <p className="body-s" style={{ maxWidth: 640 }}>{intro}</p>}
      </div>
    </Reveal>
  );
}

export function Hero({ p }: { p: Project }) {
  return (
    <section className="cs-hero">
      <Reveal>
        <div style={{ display: "grid", gap: 24 }}>
          <nav className="breadcrumb label-s" aria-label="Breadcrumb">
            <Link href="/projects">← Projects</Link>
            <span>/</span>
            <span>{p.title}</span>
          </nav>
          <span className="label">Project {pad(p.order)} · {p.year}{p.category ? ` · ${p.category}` : ""}</span>
          <h1 className="display-l">{p.title}</h1>
          <p className="body-l" style={{ maxWidth: 560 }}>{p.tagline}</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {p.links.figmaPrototype && <a className="btn btn--primary" href="#product">Launch prototype <span aria-hidden>→</span></a>}
            {p.links.live && <a className="btn btn--secondary" href={p.links.live} target="_blank" rel="noreferrer">Live site <span aria-hidden>↗</span></a>}
            {p.links.github && <a className="btn btn--secondary" href={p.links.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden>↗</span></a>}
          </div>
        </div>
      </Reveal>
      <Planet planet={p.planet} style={{ width: "min(440px, 80%)", justifySelf: "center" }} />
    </section>
  );
}

export function Snapshot({ p }: { p: Project }) {
  const s = p.snapshot;
  const facts: [string, string][] = [["Role", s.role], ["Team", s.team], ["Timeline", s.timeline], ["Tools", s.tools.join(" · ")], ["Outcome", s.outcome]];
  return (
    <section id="snapshot" className="cs-section">
      <Reveal>
        <div className="glass" style={{ padding: "36px 40px" }}>
          <div className="facts">
            {facts.map(([k, v]) => (
              <div key={k} style={{ display: "grid", gap: 8 }}>
                <span className="label-s">{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <hr className="divider" />
          <div style={{ display: "flex", gap: 24, alignItems: "baseline", flexWrap: "wrap" }}>
            <span className="label-s" style={{ color: "var(--color-text-accent)" }}>My contribution</span>
            <p className="body-l" style={{ color: "var(--color-text-primary)", flex: 1, minWidth: 280 }}>{s.contribution}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function MissionBrief({ p }: { p: Project }) {
  const b = p.brief;
  return (
    <section id="brief" className="cs-section">
      <SectionHeader n={2} title="Mission Brief" />
      <div className="grid-2" style={{ gap: 64, alignItems: "start" }}>
        <Reveal><p className="h1">“{b.problem}”</p></Reveal>
        <RevealGroup className="stack" >
          {([["Goal", b.goal], ["Users", b.users], ["Constraints", b.constraints]] as const).map(([k, v]) => (
            <Reveal key={k}><div style={{ display: "grid", gap: 6 }}><span className="label-s" style={{ color: "var(--color-text-accent)" }}>{k}</span><p style={{ margin: 0, color: "var(--color-text-secondary)" }}>{v}</p></div></Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function Crew({ p }: { p: Project }) {
  const c = p.crew;
  const levels: [string, string[], boolean][] = [["Owned", c.owned, true], ["Co-led", c.coLed, false], ["Supported", c.supported, false]];
  return (
    <section id="crew" className="cs-section">
      <SectionHeader n={3} title="Crew Manifest" intro="Who was on the team, and exactly what I owned, co-led and supported." />
      <RevealGroup className="grid-3">
        {levels.filter(([, items]) => items.length).map(([lvl, items, accent]) => (
          <Reveal key={lvl}>
            <div className="glass card" style={{ display: "grid", gap: 16, height: "100%" }}>
              <h3 className="h3">{lvl}</h3>
              <div className="chips">{items.map((it) => <span key={it} className={`chip ${accent ? "chip--accent" : ""}`}>{it}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </RevealGroup>
      <Reveal>
        <div className="chips" style={{ marginTop: 24 }}>
          {c.members.map((m) => (
            <span key={m.name + m.role} className={`chip ${m.you ? "chip--accent" : ""}`}>{m.name} · {m.role}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function FlightLog({ p }: { p: Project }) {
  const f = p.flightLog;
  return (
    <section id="flight-log" className="cs-section">
      <SectionHeader n={4} title="Flight Log" intro="The process, phase by phase — what happened, and what I did." />
      <RevealGroup className="grid-5">
        {f.phases.map((ph, i) => (
          <Reveal key={ph.name}>
            <div className="glass card" style={{ display: "grid", gap: 12, padding: 20, height: "100%" }}>
              <span className="label-s" style={{ color: "var(--color-text-accent)" }}>Phase {pad(i + 1)}</span>
              <h3 className="h3">{ph.name}</h3>
              <p className="body-s">{ph.summary}</p>
              <p className="body-s" style={{ color: "var(--color-text-secondary)" }}><strong style={{ fontWeight: 500 }}>My work: </strong>{ph.myWork}</p>
              <Media media={ph.media} minHeight={120} />
            </div>
          </Reveal>
        ))}
      </RevealGroup>
      {f.beforeAfter && <Reveal><div style={{ marginTop: 40 }}><BeforeAfter {...f.beforeAfter} /></div></Reveal>}
      {f.research && f.research.length > 0 && (
        <RevealGroup className="grid-3" >
          {f.research.map((m, i) => <Reveal key={i}><div style={{ marginTop: 24 }}><Media media={m} minHeight={240} /></div></Reveal>)}
        </RevealGroup>
      )}
    </section>
  );
}

export function KeyDecisions({ p }: { p: Project }) {
  if (!p.decisions.length) return null;
  return (
    <section id="decisions" className="cs-section">
      <SectionHeader n={5} title="Key Decisions" intro="Choices I drove — the insight behind each one and what it changed." />
      <RevealGroup className="grid-3">
        {p.decisions.map((d, i) => (
          <Reveal key={i}>
            <div className="glass card" style={{ display: "grid", gap: 16, height: "100%" }}>
              {([["Insight", d.insight], ["↓ Decision", d.decision], ...(d.rejected ? [["Not chosen", d.rejected]] : []), ["↓ Result", d.result]] as [string, string][]).map(([k, v]) => (
                <div key={k} style={{ display: "grid", gap: 6 }}>
                  <span className="label-s" style={{ color: "var(--color-text-accent)" }}>{k}</span>
                  <p className="body-s" style={{ color: "var(--color-text-secondary)" }}>{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
}

export function Product({ p }: { p: Project }) {
  const pr = p.product;
  return (
    <section id="product" className="cs-section">
      <SectionHeader n={6} title="The Product" intro="The final design. Hover the glowing points to see what each feature does." />
      <Reveal><HotspotImage media={pr.hero} hotspots={pr.hotspots} /></Reveal>
      {(p.links.figmaPrototype || p.links.walkthroughVideo) && (
        <Reveal>
          <div className="glass" style={{ marginTop: 40, padding: 40, display: "grid", gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)", gap: 40, alignItems: "center" }}>
            {p.links.figmaPrototype ? <FigmaPrototype url={p.links.figmaPrototype} title={p.title} /> : <Media media={{ src: p.links.walkthroughVideo, alt: "Walkthrough", type: "video" }} />}
            <div style={{ display: "grid", gap: 20 }}>
              <h2 className="h2">Try the prototype</h2>
              <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>Click through the real Figma prototype{p.links.walkthroughVideo ? ", or watch the walkthrough on mobile" : ""}.</p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {p.links.figmaFile && <a className="btn btn--secondary" href={p.links.figmaFile} target="_blank" rel="noreferrer">Open Figma file ↗</a>}
                {p.links.walkthroughVideo && p.links.figmaPrototype && <a className="btn btn--ghost" href={p.links.walkthroughVideo} target="_blank" rel="noreferrer">Watch walkthrough →</a>}
              </div>
            </div>
          </div>
        </Reveal>
      )}
      {pr.gallery && pr.gallery.length > 0 && (
        <RevealGroup className="grid-2">{pr.gallery.map((m, i) => <Reveal key={i}><div style={{ marginTop: 24 }}><Media media={m} minHeight={280} /></div></Reveal>)}</RevealGroup>
      )}
      {pr.figmaShots && pr.figmaShots.length > 0 && (
        <>
          <Reveal><p className="label-s" style={{ marginTop: 48 }}>Inside the Figma file</p></Reveal>
          <RevealGroup className="grid-3">{pr.figmaShots.map((m, i) => <Reveal key={i}><div style={{ marginTop: 16 }}><Media media={m} minHeight={220} /></div></Reveal>)}</RevealGroup>
        </>
      )}
    </section>
  );
}

export function Systems({ p }: { p: Project }) {
  const s = p.systems;
  return (
    <section id="systems" className="cs-section">
      <SectionHeader n={7} title="Systems" intro={s.summary} />
      {s.designToCode && (
        <RevealGroup className="grid-2">
          <Reveal><span className="label-s">Figma</span><div style={{ marginTop: 10 }}><Media media={s.designToCode.figma} minHeight={300} /></div></Reveal>
          <Reveal><span className="label-s">Code</span><div style={{ marginTop: 10 }}><Media media={s.designToCode.code} minHeight={300} /></div></Reveal>
        </RevealGroup>
      )}
      <Reveal><div className="chips" style={{ marginTop: 32 }}>{s.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div></Reveal>
      {s.architecture && <Reveal><div style={{ marginTop: 32 }}><Media media={s.architecture} minHeight={280} /></div></Reveal>}
      {s.codeHighlight && (
        <Reveal>
          <div className="grid-2" style={{ marginTop: 40, alignItems: "start" }}>
            <pre className="code"><code>{s.codeHighlight.code}</code></pre>
            <div style={{ display: "grid", gap: 12 }}>
              <h3 className="h3">{s.codeHighlight.title}</h3>
              <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>{s.codeHighlight.explanation}</p>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}

export function Telemetry({ p }: { p: Project }) {
  const t = p.telemetry;
  if (!t.stats.length && !t.findings?.length) return null;
  return (
    <section id="telemetry" className="cs-section">
      <SectionHeader n={8} title="Telemetry" intro="Results, metrics and what testing told us." />
      <RevealGroup className="grid-3">
        {t.stats.map((s) => (
          <Reveal key={s.label}>
            <div className="glass card" style={{ display: "grid", gap: 8 }}>
              <span className="stat"><CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} /></span>
              <span className="label-s">{s.label}</span>
            </div>
          </Reveal>
        ))}
      </RevealGroup>
      {t.findings && t.findings.length > 0 && (
        <Reveal>
          <ul style={{ marginTop: 32, paddingLeft: 20, color: "var(--color-text-secondary)", display: "grid", gap: 8 }}>
            {t.findings.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </Reveal>
      )}
    </section>
  );
}

export function Debrief({ p }: { p: Project }) {
  return (
    <section id="debrief" className="cs-section">
      <SectionHeader n={9} title="Debrief" />
      <RevealGroup className="grid-2" >
        <Reveal><div style={{ display: "grid", gap: 12 }}><h3 className="h3">What worked</h3><p style={{ margin: 0, color: "var(--color-text-secondary)" }}>{p.debrief.worked}</p></div></Reveal>
        <Reveal><div style={{ display: "grid", gap: 12 }}><h3 className="h3">What I’d do differently</h3><p style={{ margin: 0, color: "var(--color-text-secondary)" }}>{p.debrief.differently}</p></div></Reveal>
      </RevealGroup>
    </section>
  );
}

export function NextMission({ next }: { next: Project }) {
  return (
    <section className="cs-section">
      <Reveal>
        <Link href={`/projects/${next.slug}`} className="glass" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, padding: "40px 48px", borderRadius: 24, textDecoration: "none" }}>
          <div style={{ display: "grid", gap: 8 }}>
            <span className="label-s" style={{ color: "var(--color-text-accent)" }}>Next mission</span>
            <span className="h1">{next.title} →</span>
          </div>
          <Planet planet={next.planet} style={{ width: 120 }} />
        </Link>
      </Reveal>
    </section>
  );
}
