import type { Media as MediaType } from "@/content/types";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Shows an image or looping video. If `src` is empty it renders a labelled
 * dashed placeholder in development (so you can see where content goes)
 * and nothing in production.
 */
export function Media({ media, minHeight = 200, className }: { media?: MediaType; minHeight?: number; className?: string }) {
  if (!media) return null;
  if (!media.src) {
    if (!isDev) return null;
    return (
      <div className={`slot ${className ?? ""}`} style={{ minHeight }}>
        Add image · {media.alt}
      </div>
    );
  }
  const isVideo = media.type === "video" || /\.(mp4|webm|mov)$/i.test(media.src);
  return (
    <figure className={className} style={{ margin: 0 }}>
      <div className="media">
        {isVideo ? (
          <video src={media.src} poster={media.poster} autoPlay muted loop playsInline aria-label={media.alt} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.src} alt={media.alt} loading="lazy" />
        )}
      </div>
      {media.caption && <figcaption className="body-s">{media.caption}</figcaption>}
    </figure>
  );
}
