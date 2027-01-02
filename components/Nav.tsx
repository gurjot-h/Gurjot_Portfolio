"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/blueprint", label: "Blueprint" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const brand = <><span className="nav__signal" aria-hidden />{site.name}</>;

  return (
    <>
      <header className="nav">
        {site.linkedin ? (
          <a className="nav__brand" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on LinkedIn (opens in a new tab)`}>{brand}</a>
        ) : (
          <span className="nav__brand">{brand}</span>
        )}
        <nav aria-label="Main">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="nav__link" aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <Link href="/projects" className="btn btn--secondary">Skip the tour <span aria-hidden>→</span></Link>
        <button className="nav__menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>Menu <span aria-hidden>≡</span></button>
      </header>
      {open && (
        <div id="mobile-menu" className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span className="label-s">Navigate</span>
            <button className="nav__menu-btn" style={{ display: "inline-flex" }} onClick={() => setOpen(false)} autoFocus>Close ✕</button>
          </div>
          <ol>
            {links.map((l, i) => (
              <li key={l.href}><Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}><span className="label-s" style={{ color: "var(--color-text-accent)" }}>{String(i).padStart(2, "0")}</span>{l.label}</Link></li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}
