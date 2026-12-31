"use client";
// The 3D home hub. Layout mirrors the Dune / Hub frame in Figma:
// black hole in the centre (About), three project planets on tilted orbits,
// station (Blueprint), astronaut (Contact) and the pilotable asteroid (Skills).
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { projects } from "@/content";
import { Starfield } from "./Starfield";
import { BlackHole } from "./BlackHole";
import { Planet3D, type Surface } from "./Planet3D";
import { Station } from "./Station";
import { Astronaut } from "./Astronaut";
import { Asteroid } from "./Asteroid";
import { HubLabel } from "./HubLabel";
import { prefersReducedMotion } from "./store";

// ✏️ Tweak positions here. Orbits are circles in the XZ plane, seen from above at an angle.
const ORBITS = [
  { radius: 6.9, angle: 3.0, size: 0.56 }, // project 1
  { radius: 4.9, angle: -2.55, size: 0.62 }, // project 2
  { radius: 5.9, angle: -0.7, size: 0.48 }, // project 3
];
const ORBIT_SPEED = 0.012; // radians per second

const CAMERA_Y = 4.2, LOOK_AT_Y = -0.2, FOV = 45;
const cameraZ = (aspect: number) => (aspect < 0.8 ? 26 : aspect < 1.3 ? 19 : 14.5);

/** Keeps the station in the upper right, outside every orbit, whatever the screen shape. */
function stationPosition(aspect: number): [number, number, number] {
  const z = cameraZ(aspect), depth = z + 1.5;
  const halfWidth = Math.tan((FOV * Math.PI) / 360) * aspect;
  const right = Math.min(0.54, halfWidth - 1.6 / depth - 0.06); // ✏️ how far right
  const up = 0.2; // ✏️ how far up
  const len = Math.hypot(z, CAMERA_Y - LOOK_AT_Y), sin = (CAMERA_Y - LOOK_AT_Y) / len, cos = z / len;
  return [right * depth, CAMERA_Y + depth * (up * cos - sin), z - depth * (cos + up * sin)];
}
const SURFACES: Surface[] = ["gas", "ice", "desert"];

function useHoverCursor(hovered: boolean) {
  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => { document.body.style.cursor = ""; };
  }, [hovered]);
}

/** Wraps an object with hover state, click-to-navigate and a label underneath. */
function Hotspot({ href, label, labelOffset, children, position }: {
  href: string; label: string; labelOffset: number; position?: [number, number, number]; children: (hovered: boolean) => ReactNode;
}) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  useEffect(() => { router.prefetch(href); }, [router, href]);
  return (
    <group
      position={position}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); router.push(href); }}
    >
      {children(hovered)}
      <HubLabel text={label} hovered={hovered} offset={labelOffset} />
    </group>
  );
}

function OrbitingPlanet({ i, animate }: { i: number; animate: boolean }) {
  const p = projects[i];
  const o = ORBITS[i];
  const holder = useRef<THREE.Group>(null);
  const angle = useRef(o.angle);
  useFrame((_, dt) => {
    if (animate) angle.current += ORBIT_SPEED * dt;
    holder.current?.position.set(Math.cos(angle.current) * o.radius, 0, Math.sin(angle.current) * o.radius);
  });
  if (!p) return null;
  return (
    <group ref={holder}>
      <Hotspot href={`/projects/${p.slug}`} label={`${String(p.order).padStart(2, "0")} · ${p.title}`} labelOffset={o.size + 0.45}>
        {(h) => <Planet3D color={p.planet.color} glow={p.planet.glow} surface={p.planet.surface ?? SURFACES[i % 3]} size={o.size} hovered={h} animate={animate} />}
      </Hotspot>
    </group>
  );
}

function Orbits() {
  const rings = useMemo(
    () => ORBITS.map((o) => Array.from({ length: 129 }, (_, k) => { const a = (k / 128) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * o.radius, 0, Math.sin(a) * o.radius); })),
    []
  );
  return (
    <>
      {rings.map((pts, i) => (
        <Line key={i} points={pts} color="#ff8a1f" transparent opacity={0.16} lineWidth={1} dashed dashSize={0.12} gapSize={0.3} />
      ))}
    </>
  );
}

function CameraRig() {
  const { camera, pointer, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    target.set(pointer.x * 0.7, CAMERA_Y + pointer.y * 0.35, cameraZ(size.width / size.height));
    camera.position.lerp(target, Math.min(1, dt * 1.5));
    camera.lookAt(0, LOOK_AT_Y, 0);
  });
  return null;
}

export default function Scene() {
  const [animate] = useState(() => !prefersReducedMotion());
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, CAMERA_Y, 14.5], fov: FOV, near: 0.1, far: 300 }} gl={{ antialias: true, powerPreference: "high-performance" }}>
      <color attach="background" args={["#05060a"]} />
      <ambientLight intensity={0.1} />
      <hemisphereLight args={["#bfe9ff", "#2a1606", 0.35]} />
      <pointLight position={[0, 0.3, 0]} intensity={90} color="#ffb36b" decay={2} />
      <directionalLight position={[-6, 4, 6]} intensity={0.55} color="#9fdfff" />

      <Starfield animate={animate} />
      <CameraRig />
      <Orbits />

      <Hotspot href="/about" label="Origin · About" labelOffset={2.0} position={[0, 0.2, 0]}>
        {(h) => <BlackHole hovered={h} animate={animate} />}
      </Hotspot>

      {projects.slice(0, 3).map((_, i) => <OrbitingPlanet key={i} i={i} animate={animate} />)}

      <StationHotspot animate={animate} />

      <Hotspot href="/contact" label="Signal · Contact" labelOffset={0.9} position={[3.5, -1.7, 4.3]}>
        {(h) => <Astronaut hovered={h} animate={animate} />}
      </Hotspot>

      <AsteroidHotspot animate={animate} />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={0.75} radius={0.55} luminanceThreshold={0.45} luminanceSmoothing={0.2} />
        <Vignette offset={0.3} darkness={0.65} />
      </EffectComposer>
    </Canvas>
  );
}

function StationHotspot({ animate }: { animate: boolean }) {
  const aspect = useThree((s) => s.size.width / s.size.height);
  const position = useMemo(() => stationPosition(aspect), [aspect]);
  return (
    <Hotspot href="/blueprint" label="Station · Blueprint" labelOffset={1.0} position={position}>
      {(h) => <Station hovered={h} animate={animate} />}
    </Hotspot>
  );
}

// The asteroid moves, so its label rides along inside the moving group.
function AsteroidHotspot({ animate }: { animate: boolean }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  useHoverCursor(hovered);
  return (
    <group
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); router.push("/skills"); }}
    >
      <Asteroid hovered={hovered} animate={animate} />
    </group>
  );
}
