import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/content";
import { Planet } from "@/components/Planet";
import { Reveal, RevealGroup } from "@/components/Reveal";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main className="container" style={{ paddingTop: 200, paddingBottom: 160 }}>
      <Reveal>
        <div style={{ display: "grid", gap: 24, marginBottom: 64 }}>
          <span className="label">02 — Projects</span>
          <h1 className="display-l">Projects</h1>
          <p className="body-l">Three case studies — each one a planet in the system.</p>
        </div>
      </Reveal>
      <RevealGroup className="grid-3">
        {projects.map((p) => (
          <Reveal key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="project-card">
              <div className="project-card__cover">
                {p.cover?.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.cover.src} alt={p.cover.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <Planet planet={p.planet} />
                )}
              </div>
              <div className="project-card__body">
                <span className="label-s" style={{ color: "var(--color-text-accent)" }}>Project {String(p.order).padStart(2, "0")} · {p.year}</span>
                <h2 className="h3">{p.title}</h2>
                <p className="body-s">{p.tagline}</p>
                <div className="chips">{p.snapshot.tools.slice(0, 3).map((t) => <span key={t} className="chip">{t}</span>)}</div>
                <span className="btn btn--ghost">View project <span aria-hidden>→</span></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </RevealGroup>
    </main>
  );
}
