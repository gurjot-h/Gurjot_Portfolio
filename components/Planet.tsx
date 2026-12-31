import type { Project } from "@/content/types";
import { PlanetCanvas } from "./PlanetCanvas";
import { isDetailed } from "./planetSurface";

/** The project's planet. Uses your render if you add one, otherwise a soft CSS planet in its colours. */
export function Planet({ planet, className, style }: { planet: Project["planet"]; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`planet ${className ?? ""}`} style={style} aria-hidden>
      <div className="planet__glow" style={{ background: `radial-gradient(circle, ${planet.glow}aa, transparent 65%)` }} />
      {planet.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="planet__img" src={planet.image} alt="" />
      ) : (
        <div
          className="planet__body"
          style={{
            background: `radial-gradient(circle at 34% 30%, color-mix(in srgb, ${planet.color} 55%, #fff) 0%, ${planet.color} 38%, color-mix(in srgb, ${planet.color} 50%, #000) 78%, color-mix(in srgb, ${planet.color} 20%, #000) 100%)`,
            boxShadow: `0 0 60px ${planet.glow}55, inset -18px -24px 50px #0009`,
          }}
        >
          {isDetailed(planet.surface) && <PlanetCanvas surface={planet.surface} glow={planet.glow} />}
        </div>
      )}
    </div>
  );
}
