// Detailed planet surfaces, shared by the 3D planets on Home and the 2D planets
// on the Projects cards and project pages, so both always match.
import { makeNoise3 } from "./hub/noise";

export type DetailedSurface = "arrakis" | "earth";
type RGB = [number, number, number];

export const isDetailed = (s?: string): s is DetailedSurface => s === "arrakis" || s === "earth";

const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ✏️ Tweak planet colours here.
const ARRAKIS = { deep: hex("#A65F2C"), sand: hex("#D9A05B"), pale: hex("#F3D49C"), rock: hex("#5B321C"), cap: hex("#F4E6CF") };
const EARTH = { deep: hex("#0B2C66"), shallow: hex("#1F6A9E"), green: hex("#3A6B38"), dry: hex("#A88F5A"), ice: hex("#F2F8FF"), cloud: hex("#FFFFFF") };
const SEED = { arrakis: 21, earth: 8 };

/** Returns a function giving the colour (0–255) at a point on the unit sphere. */
export function surfaceSampler(surface: DetailedSurface): (x: number, y: number, z: number) => RGB {
  const { fbm } = makeNoise3(SEED[surface]);
  if (surface === "arrakis") {
    return (x, y, z) => {
      const broad = fbm(x * 1.7 + 4, y * 2.6, z * 1.7);
      const warp = fbm(x * 3 + 9, y * 3, z * 3, 4);
      // long wind-blown dune ridges, bent by the terrain
      const ridge = 1 - Math.abs(Math.sin(y * 30 + x * 5 + warp * 13));
      let c = mix(ARRAKIS.deep, ARRAKIS.sand, smooth(0.32, 0.52, broad));
      c = mix(c, ARRAKIS.pale, smooth(0.5, 0.68, broad) * 0.8);
      c = mix(c, ARRAKIS.pale, ridge * ridge * 0.28);
      // dark rock outcrops (the sietch country)
      const rock = fbm(x * 2.6 + 20, y * 2.6 + 3, z * 2.6);
      c = mix(c, ARRAKIS.rock, smooth(0.55, 0.64, rock) * 0.75);
      return mix(c, ARRAKIS.cap, smooth(0.95, 0.985, Math.abs(y) + (warp - 0.5) * 0.08) * 0.8);
    };
  }
  return (x, y, z) => {
    const h = fbm(x * 1.6 + 5, y * 1.6 + 2, z * 1.6, 6);
    const lat = Math.abs(y);
    const land = smooth(0.545, 0.558, h);
    let c = mix(EARTH.deep, EARTH.shallow, smooth(0.47, 0.555, h));
    if (land > 0) {
      const dryness = fbm(x * 3 + 30, y * 3, z * 3, 4);
      const desertBelt = 1 - smooth(0.12, 0.3, Math.abs(lat - 0.36));
      c = mix(c, mix(EARTH.green, EARTH.dry, smooth(0.42, 0.66, dryness * 0.9 + desertBelt * 0.14)), land);
    }
    const wobble = fbm(x * 4, y * 4 + 7, z * 4, 4) - 0.5;
    c = mix(c, EARTH.ice, smooth(0.86, 0.92, lat + wobble * 0.2));
    // swirling clouds, stretched along the wind
    const swirl = fbm(x * 2 + 12, y * 2, z * 2, 3) * 2;
    const cloud = fbm(x * 2.6 + swirl, y * 5.5 + swirl, z * 2.6 + 3);
    return mix(c, EARTH.cloud, smooth(0.49, 0.68, cloud) * 0.92);
  };
}
