"use client";
// Floating astronaut built from primitives, waving. Bobs gently; hover makes it tumble faster.
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Astronaut({ hovered, animate = true }: { hovered: boolean; animate?: boolean }) {
  const root = useRef<THREE.Group>(null);
  const arm = useRef<THREE.Group>(null);
  const tumble = useRef(0.1);
  useFrame((s, dt) => {
    if (!animate) return;
    const t = s.clock.elapsedTime;
    tumble.current += ((hovered ? 0.6 : 0.1) - tumble.current) * Math.min(1, dt * 2);
    if (root.current) { root.current.rotation.z += tumble.current * dt * 0.6; root.current.rotation.y = Math.sin(t * 0.4) * 0.5; root.current.position.y = Math.sin(t * 0.8) * 0.12; }
    if (arm.current) arm.current.rotation.z = -2.5 + Math.sin(t * 3) * 0.25;
  });
  const suit = <meshStandardMaterial color="#f1f3f6" roughness={0.6} />;
  const trim = <meshStandardMaterial color="#9aa2ae" roughness={0.5} metalness={0.3} />;
  const Limb = ({ p, r, len = 0.32 }: { p: [number, number, number]; r: [number, number, number]; len?: number }) => (
    <group position={p} rotation={r}><mesh position={[0, -len / 2, 0]}><capsuleGeometry args={[0.075, len, 8, 16]} />{suit}</mesh></group>
  );
  return (
    <group ref={root} rotation={[0, 0, -0.35]} scale={0.95}>
      {/* torso + backpack */}
      <mesh><capsuleGeometry args={[0.2, 0.28, 8, 24]} />{suit}</mesh>
      <mesh position={[0, 0.05, -0.2]}><boxGeometry args={[0.34, 0.42, 0.16]} />{suit}</mesh>
      <mesh position={[0, 0.06, 0.19]}><boxGeometry args={[0.16, 0.12, 0.04]} />{trim}</mesh>
      {/* helmet + gold visor */}
      <mesh position={[0, 0.42, 0]}><sphereGeometry args={[0.19, 32, 32]} />{suit}</mesh>
      <mesh position={[0, 0.43, 0.075]} scale={[1, 0.85, 0.75]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#e0a43c" roughness={0.15} metalness={1} emissive="#5a3300" emissiveIntensity={0.6} />
      </mesh>
      {/* arms: right one waving */}
      <group ref={arm} position={[0.24, 0.12, 0]} rotation={[0, 0, -2.5]}><mesh position={[0, -0.17, 0]}><capsuleGeometry args={[0.075, 0.32, 8, 16]} />{suit}</mesh></group>
      <Limb p={[-0.24, 0.12, 0]} r={[0.2, 0, 0.5]} />
      {/* legs */}
      <Limb p={[0.1, -0.3, 0]} r={[0.3, 0, 0.15]} len={0.4} />
      <Limb p={[-0.1, -0.3, 0]} r={[-0.25, 0, -0.2]} len={0.4} />
    </group>
  );
}
