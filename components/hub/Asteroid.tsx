"use client";
// The asteroid mini-game. Arrow keys / glass buttons give it a thruster impulse;
// it moves fast then slows to a stop (exponential damping), leaving a warm trail
// and a glow while it's moving. Hover: tumbles faster with a cyan glow.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Trail } from "@react-three/drei";
import * as THREE from "three";
import { makeNoise3 } from "./noise";
import { asteroidInput } from "./store";
import { radialGlow } from "./Planet3D";

const BOUNDS = { x: 8.2, yMin: -3.4, yMax: 2.8 };
const IMPULSE = 7.5; // units per second per press
const DAMPING = 2.1; // higher = stops sooner

export function Asteroid({ hovered, start = [-3.6, -1.7, 3.5], animate = true }: { hovered: boolean; start?: [number, number, number]; animate?: boolean }) {
  const holder = useRef<THREE.Group>(null);
  const rock = useRef<THREE.Mesh>(null);
  const moveGlow = useRef<THREE.Sprite>(null);
  const hoverGlow = useRef<THREE.Sprite>(null);
  const vel = useRef(new THREE.Vector2());
  const tumble = useRef(0.3);

  const geometry = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(0.36, 4);
    const { fbm } = makeNoise3(7);
    const p = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      const d = 0.75 + 0.55 * fbm(v.x * 2 + 3, v.y * 2, v.z * 2);
      v.multiplyScalar(0.36 * d);
      v.x *= 1.3;
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const h = holder.current; if (!h) return;
    const imp = asteroidInput.take();
    if (imp.x || imp.y) vel.current.add(new THREE.Vector2(imp.x * IMPULSE, imp.y * IMPULSE));
    vel.current.multiplyScalar(Math.exp(-DAMPING * dt));
    h.position.x += vel.current.x * dt;
    h.position.y += vel.current.y * dt;
    if (Math.abs(h.position.x) > BOUNDS.x) { h.position.x = Math.sign(h.position.x) * BOUNDS.x; vel.current.x = 0; }
    if (h.position.y < BOUNDS.yMin || h.position.y > BOUNDS.yMax) { h.position.y = THREE.MathUtils.clamp(h.position.y, BOUNDS.yMin, BOUNDS.yMax); vel.current.y = 0; }

    const speed = vel.current.length();
    tumble.current += ((hovered ? 2.2 : 0.3) - tumble.current) * Math.min(1, dt * 2);
    if (rock.current && animate) { rock.current.rotation.x += tumble.current * dt * 0.7; rock.current.rotation.y += tumble.current * dt; }
    if (moveGlow.current) (moveGlow.current.material as THREE.SpriteMaterial).opacity = Math.min(0.7, speed / 6);
    if (hoverGlow.current) {
      const m = hoverGlow.current.material as THREE.SpriteMaterial;
      m.opacity += ((hovered ? 0.5 : 0) - m.opacity) * Math.min(1, dt * 4);
    }
  });

  return (
    <group ref={holder} position={start}>
      <sprite ref={hoverGlow} scale={[2.2, 2.2, 1]}>
        <spriteMaterial map={radialGlow()} color="#2ad4ff" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <sprite ref={moveGlow} scale={[1.6, 1.6, 1]}>
        <spriteMaterial map={radialGlow()} color="#ffb36b" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
      <Trail width={6} length={4.5} decay={2.5} color="#ffb36b" attenuation={(w) => w * w} local={false}>
        <mesh ref={rock} geometry={geometry}>
          <meshStandardMaterial color="#5a5550" roughness={0.95} metalness={0.05} flatShading />
        </mesh>
      </Trail>
      <Html position={[0, -0.75, 0]} center style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
        <span className={`hub-label ${hovered ? "is-hovered" : ""}`}>Asteroid · Skills</span>
      </Html>
    </group>
  );
}

export { BOUNDS };
