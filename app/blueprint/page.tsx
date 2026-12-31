import type { Metadata } from "next";
import { blueprint } from "@/content/pages";
import { Media } from "@/components/Media";
import { PageHeader } from "@/components/PageHeader";
import { Reveal, RevealGroup } from "@/components/Reveal";

export const metadata: Metadata = { title: "Blueprint" };

const colors = [
  ["bg/base", "--color-bg-base"], ["bg/surface", "--color-bg-surface"], ["bg/elevated", "--color-bg-elevated"],
  ["text/primary", "--color-text-primary"], ["text/secondary", "--color-text-secondary"], ["text/accent", "--color-text-accent"],
  ["accent/primary", "--color-accent-primary"], ["accent/secondary", "--color-accent-secondary"], ["accent/signal", "--color-accent-signal"],
];
const type = [
  ["Display", "display-l", "Syncopate Bold", "Interstellar"],
  ["Heading", "h1", "Space Grotesk Medium", "Designing systems that feel alive"],
  ["Body", "body-l", "Space Grotesk Regular", "Body copy for case studies and process notes."],
  ["Label", "label", "JetBrains Mono Medium", "Coordinates 49.2827° N"],
];

export default function BlueprintPage() {
  return (
    <main className="container page">
      <PageHeader n="04" label="Blueprint" title="Blueprint" intro={blueprint.intro} />

      <section className="grid-2" style={{ gap: 64, alignItems: "center" }}>
        <Reveal><p className="h2" style={{ color: "var(--color-text-secondary)" }}>{blueprint.concept}</p></Reveal>
        <Reveal><Media media={blueprint.moodboard} minHeight={360} /></Reveal>
      </section>

      <section className="cs-section">
        <Reveal><span className="label">Colour</span></Reveal>
        <RevealGroup className="swatches">
          {colors.map(([name, v]) => (
            <Reveal key={name}><div className="swatch"><span style={{ background: `var(${v})` }} /><code className="label-s">color/{name}</code></div></Reveal>
          ))}
        </RevealGroup>
      </section>

      <section className="cs-section">
        <Reveal><span className="label">Type</span></Reveal>
        <div style={{ display: "grid", marginTop: 32 }}>
          {type.map(([name, cls, spec, sample]) => (
            <Reveal key={name}>
              <div className="type-row"><div style={{ display: "grid", gap: 6 }}><span className="label">{name}</span><span className="body-s">{spec}</span></div><span className={cls}>{sample}</span></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cs-section">
        <Reveal><span className="label">Components</span></Reveal>
        <Reveal>
          <div className="glass" style={{ marginTop: 32, padding: 40, display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn btn--primary">Enter the system <span aria-hidden>→</span></button>
            <button className="btn btn--secondary">Download résumé <span aria-hidden>→</span></button>
            <button className="btn btn--ghost">View project <span aria-hidden>→</span></button>
            <span className="chip">Next.js</span><span className="chip chip--accent">Owned</span>
            <span className="body-s">Hover the buttons — a signal streak races around the border.</span>
          </div>
        </Reveal>
      </section>

      <section className="cs-section">
        <Reveal><span className="label">Key decisions</span></Reveal>
        <RevealGroup className="grid-3">
          {blueprint.decisions.map((d) => <Reveal key={d.title}><div className="glass card" style={{ display: "grid", gap: 12, height: "100%", marginTop: 32 }}><h2 className="h3">{d.title}</h2><p className="body-s">{d.text}</p></div></Reveal>)}
        </RevealGroup>
      </section>

      <section className="cs-section grid-2" style={{ gap: 48 }}>
        {([["Accessibility", blueprint.accessibility], ["Performance", blueprint.performance]] as const).map(([k, items]) => (
          <Reveal key={k}>
            <div className="glass card" style={{ display: "grid", gap: 16 }}>
              <h2 className="h3">{k}</h2>
              <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10, color: "var(--color-text-secondary)" }}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="cs-section">
        <Reveal><span className="label">Figma → code</span></Reveal>
        <Reveal><div style={{ marginTop: 32 }}><Media media={blueprint.process} minHeight={420} /></div></Reveal>
      </section>
    </main>
  );
}
