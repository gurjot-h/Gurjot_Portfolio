import { Reveal } from "./Reveal";

export function PageHeader({ n, label, title, intro }: { n: string; label: string; title: string; intro?: string }) {
  return (
    <Reveal>
      <header style={{ display: "grid", gap: 24, marginBottom: 80 }}>
        <span className="label">{n} — {label}</span>
        <h1 className="display-l">{title}</h1>
        {intro && <p className="body-l" style={{ maxWidth: 640 }}>{intro}</p>}
      </header>
    </Reveal>
  );
}
