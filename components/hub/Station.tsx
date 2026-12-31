"use client";
// Modular space station built from primitives: truss, modules, golden solar wings, radiators.
// Hover: turns faster. (No glow, as in the Figma prototype.)
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Station({ hovered, animate = true }: { hovered: boolean; animate?: boolean }) {
  const g = useRef<THREE.Group>(null);
  const speed = useRef(0.08);
  useFrame((_, dt) => {
    speed.current += ((hovered ? 0.45 : 0.08) - speed.current) * Math.min(1, dt * 2);
    if (g.current && animate) { g.current.rotation.y += speed.current * dt; g.current.rotation.z = Math.sin(performance.now() / 4000) * 0.06; }
  });
  const white = <meshStandardMaterial color="#e9edf3" roughness={0.45} metalness={0.2} />;
  const grey = <meshStandardMaterial color="#8a919e" roughness={0.6} metalness={0.4} />;
  const gold = <meshStandardMaterial color="#d79b3a" roughness={0.35} metalness={0.7} emissive="#3a2000" emissiveIntensity={0.4} />;
  const Wing = ({ x, y }: { x: number; y: number }) => (
    <group position={[x, y, 0]}>
      <mesh>{/* panel */}<boxGeometry args={[0.36, 0.012, 1.15]} />{gold}</mesh>
      {[-0.38, 0, 0.38].map((z) => <mesh key={z} position={[0, 0.008, z]}><boxGeometry args={[0.37, 0.004, 0.012]} />{grey}</mesh>)}
    </group>
  );
  return (
    <group ref={g} rotation={[0.35, -0.5, 0]}>
      {/* main truss */}
      <mesh><boxGeometry args={[3.0, 0.07, 0.07]} />{grey}</mesh>
      {/* pressurised modules */}
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.95, 24]} />{white}</mesh>
      <mesh position={[0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.11, 0.11, 0.5, 24]} />{white}</mesh>
      <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.12, 0.12, 0.45, 24]} />{white}</mesh>
      <mesh position={[0, 0, 0.55]}><sphereGeometry args={[0.13, 24, 24]} />{white}</mesh>
      <mesh position={[0, 0.2, -0.2]}><cylinderGeometry args={[0.07, 0.07, 0.3, 16]} />{white}</mesh>
      {/* radiators */}
      <mesh position={[0.55, -0.15, 0]}><boxGeometry args={[0.02, 0.28, 0.5]} />{white}</mesh>
      <mesh position={[-0.55, -0.15, 0]}><boxGeometry args={[0.02, 0.28, 0.5]} />{white}</mesh>
      {/* solar wings at both ends */}
      {[-1.35, -0.95, 0.95, 1.35].map((x) => <Wing key={x} x={x} y={0} />)}
    </group>
  );
}
