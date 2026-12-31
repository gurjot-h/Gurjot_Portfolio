"use client";
// Procedural planet: canvas-generated surface texture, atmosphere rim and a hover glow.
// Hover: it spins faster and a soft glow fades in behind it.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeNoise3 } from "./noise";
import { isDetailed, surfaceSampler, type DetailedSurface } from "../planetSurface";

export type Surface = "gas" | "ice" | "desert" | DetailedSurface;

function surfaceTexture(color: string, surface: Surface, seed: number) {
  const W = 512, H = 256;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(W, H);
  const { fbm } = makeNoise3(seed);
  const base = new THREE.Color(color);
  const light = base.clone().lerp(new THREE.Color("#ffffff"), 0.55);
  const dark = base.clone().lerp(new THREE.Color("#000000"), 0.45);
  const c = new THREE.Color();
  const sample = isDetailed(surface) ? surfaceSampler(surface) : null;
  for (let y = 0; y < H; y++) {
    const lat = (y / H - 0.5) * Math.PI;
    for (let x = 0; x < W; x++) {
      const lon = (x / W) * Math.PI * 2;
      const px = Math.cos(lat) * Math.cos(lon), py = Math.sin(lat), pz = Math.cos(lat) * Math.sin(lon);
      if (sample) {
        const o = (y * W + x) * 4;
        [img.data[o], img.data[o + 1], img.data[o + 2]] = sample(px, py, pz);
        img.data[o + 3] = 255;
        continue;
      }
      let v: number;
      if (surface === "gas") {
        const warp = fbm(px * 2.2, py * 2.2, pz * 2.2) * 3.2;
        v = 0.5 + 0.5 * Math.sin(py * 14 + warp);
        c.copy(dark).lerp(light, v);
      } else if (surface === "ice") {
        const land = fbm(px * 1.8 + 5, py * 1.8, pz * 1.8);
        const cloud = fbm(px * 3.5, py * 3.5 + 9, pz * 3.5);
        c.copy(dark).lerp(base, Math.min(1, land * 1.4));
        if (cloud > 0.55) c.lerp(new THREE.Color("#f4fbff"), Math.min(1, (cloud - 0.55) * 4));
      } else {
        const dunes = fbm(px * 3 + 2, py * 6, pz * 3, 6);
        v = Math.pow(dunes, 1.3) * 1.5;
        c.copy(dark).lerp(light, Math.min(1, v));
      }
      const i = (y * W + x) * 4;
      img.data[i] = c.r * 255; img.data[i + 1] = c.g * 255; img.data[i + 2] = c.b * 255; img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const atmoVert = /* glsl */ `
  varying vec3 vNormal; varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal); vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const atmoFrag = /* glsl */ `
  uniform vec3 uColor; uniform float uStrength;
  varying vec3 vNormal; varying vec3 vView;
  void main() {
    float f = pow(1.0 - max(dot(vNormal, vView), 0.0), 3.5);
    gl_FragColor = vec4(uColor * f * uStrength, f * 0.8);
  }
`;

let glowTex: THREE.Texture | null = null;
function radialGlow() {
  if (glowTex) return glowTex;
  const s = 128, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const g = cv.getContext("2d")!;
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, "rgba(255,255,255,0.9)"); grad.addColorStop(0.4, "rgba(255,255,255,0.25)"); grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad; g.fillRect(0, 0, s, s);
  glowTex = new THREE.CanvasTexture(cv);
  return glowTex;
}

export function Planet3D({
  color, glow, surface, size, hovered, animate = true, glowStrength = 0.5,
}: { color: string; glow: string; surface: Surface; size: number; hovered: boolean; animate?: boolean; glowStrength?: number }) {
  const body = useRef<THREE.Mesh>(null);
  const sprite = useRef<THREE.Sprite>(null);
  const spin = useRef(0.06);
  const map = useMemo(() => surfaceTexture(color, surface, color.length * 7 + size * 100), [color, surface, size]);
  const atmo = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: atmoVert, fragmentShader: atmoFrag, uniforms: { uColor: { value: new THREE.Color(glow) }, uStrength: { value: 0.9 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide, toneMapped: false }),
    [glow]
  );
  useFrame((_, dt) => {
    spin.current += ((hovered ? 0.7 : 0.06) - spin.current) * Math.min(1, dt * 2);
    if (body.current && animate) body.current.rotation.y += spin.current * dt;
    if (sprite.current) {
      const m = sprite.current.material as THREE.SpriteMaterial;
      m.opacity += ((hovered ? glowStrength : 0) - m.opacity) * Math.min(1, dt * 4);
      const k = size * (hovered ? 5 : 3.6);
      sprite.current.scale.lerp(new THREE.Vector3(k, k, 1), Math.min(1, dt * 4));
    }
  });
  return (
    <group>
      <sprite ref={sprite} scale={[size * 3.6, size * 3.6, 1]} renderOrder={-1}>
        <spriteMaterial map={radialGlow()} color={glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <mesh ref={body} rotation={[0.25, 0, 0.12]}>
        <sphereGeometry args={[size, 64, 64]} />
        {/* Earth gets a little light of its own so the orange black-hole light doesn't hide its blues */}
        <meshStandardMaterial map={map} roughness={0.9} metalness={0} emissiveMap={map} emissive="#ffffff" emissiveIntensity={surface === "earth" ? 0.35 : 0} />
      </mesh>
      <mesh scale={1.03} material={atmo}>
        <sphereGeometry args={[size, 48, 48]} />
      </mesh>
    </group>
  );
}

export { radialGlow };
