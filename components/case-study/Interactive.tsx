"use client";
// Interactive pieces used on case study pages.
import { useState } from "react";
import type { Hotspot, Media as MediaType } from "@/content/types";
import { Media } from "@/components/Media";

/** Drag to compare an early version with the final one. */
export function BeforeAfter({ before, after, caption }: { before: MediaType; after: MediaType; caption?: string }) {
  const [pos, setPos] = useState(50);
  if (!before.src || !after.src) {
    return (
      <div className="grid-2">
        <Media media={before} minHeight={320} />
        <Media media={after} minHeight={320} />
        {caption && <p className="body-s" style={{ gridColumn: "1 / -1" }}>{caption}</p>}
      </div>
    );
  }
  return (
    <figure style={{ margin: 0 }}>
      <div className="before-after">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before.src} alt={before.alt} style={{ width: "100%" }} />
        <div className="before-after__after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={after.src} alt={after.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div className="before-after__handle" style={{ left: `${pos}%` }} aria-hidden />
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare before and after" />
      </div>
      <figcaption className="body-s" style={{ display: "flex", justifyContent: "space-between" }}>
        <span>← Before</span>
        {caption && <span>{caption}</span>}
        <span>After →</span>
      </figcaption>
    </figure>
  );
}

/** Hero image with glowing hotspots that explain features on hover/focus. */
export function HotspotImage({ media, hotspots = [] }: { media?: MediaType; hotspots?: Hotspot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!media) return null;
  return (
    <div className="hotspots">
      <Media media={media} minHeight={520} />
      {media.src &&
        hotspots.map((h, i) => (
          <button
            key={i}
            className="hotspot"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            onMouseEnter={() => setOpen(i)}
            onMouseLeave={() => setOpen(null)}
            onFocus={() => setOpen(i)}
            onBlur={() => setOpen(null)}
            aria-label={h.title}
          >
            {open === i && (
              <span className="hotspot__tip glass" role="tooltip">
                <span className="label" style={{ display: "block", marginBottom: 6 }}>{h.title}</span>
                <span className="body-s">{h.text}</span>
              </span>
            )}
          </button>
        ))}
    </div>
  );
}

/**
 * Figma prototype that only loads when clicked (embeds are heavy).
 * Paste your prototype's share link into `links.figmaPrototype`.
 * In Figma, set sharing to "Anyone with the link can view" or the embed won't load.
 */
export function FigmaPrototype({ url, title }: { url: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const embed = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  return (
    <div className="media" style={{ aspectRatio: "16 / 10", position: "relative", background: "var(--color-bg-elevated)" }}>
      {loaded ? (
        <iframe src={embed} title={`${title} Figma prototype`} style={{ width: "100%", height: "100%", border: 0 }} allowFullScreen />
      ) : (
        <button className="btn btn--primary" onClick={() => setLoaded(true)} style={{ position: "absolute", inset: 0, margin: "auto", width: "fit-content", height: "fit-content" }}>
          ▶ Launch prototype
        </button>
      )}
    </div>
  );
}
