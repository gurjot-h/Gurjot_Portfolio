import type { Metadata } from "next";
import { contact } from "@/content/pages";
import { site } from "@/content/site";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ContactForm, CopyEmail } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="container page">
      <PageHeader n="05" label="Contact" title={contact.title} intro={contact.intro} />
      <section className="grid-2" style={{ gap: 64, alignItems: "start" }}>
        <Reveal>
          <div style={{ display: "grid", gap: 28 }}>
            <span className="label-s">{contact.availability}</span>
            <CopyEmail email={site.email} />
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a className="btn btn--primary" href={site.resume} target="_blank" rel="noreferrer">Résumé <span aria-hidden>↓</span></a>
              {site.linkedin && <a className="btn btn--secondary" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden>↗</span></a>}
              {site.github && <a className="btn btn--secondary" href={site.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden>↗</span></a>}
            </div>
          </div>
        </Reveal>
        <Reveal><ContactForm email={site.email} /></Reveal>
      </section>
    </main>
  );
}
