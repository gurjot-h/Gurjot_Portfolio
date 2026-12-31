import Link from "next/link";
import type { Metadata } from "next";
import { about } from "@/content/pages";
import { site } from "@/content/site";
import { Media } from "@/components/Media";
import { PageHeader } from "@/components/PageHeader";
import { Reveal, RevealGroup } from "@/components/Reveal";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="container page">
      <PageHeader n="01" label="About" title={about.title} intro={about.intro} />

      <section className="grid-2" style={{ gap: 64, alignItems: "start" }}>
        <Reveal><Media media={about.photo} minHeight={480} /></Reveal>
        <RevealGroup className="stack">
          {about.story.map((p, i) => <Reveal key={i}><p className="body-l">{p}</p></Reveal>)}
          <Reveal>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a className="btn btn--primary" href={site.resume} target="_blank" rel="noreferrer">Download résumé <span aria-hidden>↓</span></a>
              <Link className="btn btn--secondary" href="/contact">Send a signal <span aria-hidden>→</span></Link>
            </div>
          </Reveal>
        </RevealGroup>
      </section>

      <section className="cs-section">
        <Reveal><span className="label">How I work</span></Reveal>
        <RevealGroup className="grid-3" >
          {about.principles.map((p, i) => (
            <Reveal key={i}><div className="glass card" style={{ display: "grid", gap: 12, height: "100%", marginTop: 32 }}><h2 className="h3">{p.title}</h2><p className="body-s">{p.text}</p></div></Reveal>
          ))}
        </RevealGroup>
      </section>

      <section className="cs-section grid-2" style={{ gap: 64, alignItems: "start" }}>
        <div>
          <Reveal><span className="label">Trajectory</span></Reveal>
          <ol className="timeline">
            {about.trajectory.map((t, i) => (
              <Reveal key={i}><li><span className="label-s">{t.when}</span><strong className="h3">{t.what}</strong><span className="body-s">{t.where}</span></li></Reveal>
            ))}
          </ol>
        </div>
        <div>
          <Reveal><span className="label">Now</span></Reveal>
          <ul style={{ marginTop: 32, paddingLeft: 20, display: "grid", gap: 12, color: "var(--color-text-secondary)" }}>
            {about.now.map((n) => <Reveal key={n}><li>{n}</li></Reveal>)}
          </ul>
        </div>
      </section>
    </main>
  );
}
