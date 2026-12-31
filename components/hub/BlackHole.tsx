"use client";
// Gargantua-style black hole, built from layers:
//   1. event horizon (black sphere)
//   2. accretion disk (tilted ring, swirling noise shader, brighter on the approaching side)
//   3. lensed halo (camera-facing ring = the back of the disk bent over and under the sphere)
//   4. photon ring (thin bright edge)
// Bloom in the scene makes it glow.
import { useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import { glslNoise } from "./noise";

const diskFrag = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uInner;
  uniform float uOuter;
  uniform float uGain;
  uniform float uDoppler;
  varying vec3 vPos;
  ${glslNoise}
  void main() {
    float r = length(vPos.xy);
    float a = atan(vPos.y, vPos.x);
    float t = clamp((r - uInner) / (uOuter - uInner), 0.0, 1.0);
    float swirl = a + uTime * uSpeed * (1.6 - t);
    vec2 q = vec2(cos(swirl), sin(swirl)) * (2.0 + r * 1.6);
    float n = fbm(q + vec2(r * 3.0, -uTime * 0.15));
    float streak = smoothstep(0.35, 0.85, fbm(q * 2.2 + r * 6.0));
    vec3 hot = vec3(1.0, 0.96, 0.88);
    vec3 spice = vec3(1.0, 0.55, 0.12);
    vec3 fire = vec3(0.95, 0.22, 0.05);
    vec3 col = mix(hot, spice, smoothstep(0.0, 0.4, t));
    col = mix(col, fire, smoothstep(0.4, 1.0, t));
    float bright = pow(1.0 - t, 1.4) * (0.55 + 0.7 * n + 0.5 * streak);
    float doppler = 1.0 - uDoppler * cos(a);
    float alpha = smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.7, 1.0, t));
    gl_FragColor = vec4(col * bright * doppler * uGain, alpha * clamp(bright, 0.0, 1.0));
  }
`;
const diskVert = /* glsl */ `
  varying vec3 vPos;
  void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

function useDiskMaterial(inner: number, outer: number, gain: number, doppler: number) {
  return useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: diskVert,
        fragmentShader: diskFrag,
        uniforms: { uTime: { value: 0 }, uSpeed: { value: 0.25 }, uInner: { value: inner }, uOuter: { value: outer }, uGain: { value: gain }, uDoppler: { value: doppler } },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    [inner, outer, gain, doppler]
  );
}

export function BlackHole({ hovered, animate = true, ...props }: { hovered: boolean; animate?: boolean } & ThreeElements["group"]) {
  const group = useRef<THREE.Group>(null);
  const disk = useDiskMaterial(1.3, 3.3, 1.35, 0.55);
  const halo = useDiskMaterial(1.04, 1.75, 1.6, 0.0);
  const speed = useRef(0.25);

  useFrame((s, dt) => {
    const target = hovered ? 0.9 : 0.25;
    speed.current += (target - speed.current) * Math.min(1, dt * 2.5);
    const t = animate ? s.clock.elapsedTime : 0;
    for (const m of [disk, halo]) { m.uniforms.uTime.value = t; m.uniforms.uSpeed.value = speed.current; }
    if (group.current) {
      const k = hovered ? 1.05 : 1;
      group.current.scale.lerp(new THREE.Vector3(k, k, k), Math.min(1, dt * 4));
    }
  });

  return (
    <group ref={group} {...props}>
      {/* event horizon */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color="#000000" toneMapped={false} />
      </mesh>
      {/* accretion disk, tilted almost edge-on. It ignores the mouse so it can't block planets near it */}
      <mesh raycast={() => null} rotation={[-Math.PI / 2 + 0.16, 0, -0.18]} material={disk} renderOrder={2}>
        <ringGeometry args={[1.3, 3.3, 256, 8]} />
      </mesh>
      {/* lensed halo + photon ring always face the camera */}
      <Billboard>
        <mesh material={halo} renderOrder={0}>
          <ringGeometry args={[1.04, 1.75, 256, 4]} />
        </mesh>
        <mesh renderOrder={0}>
          <ringGeometry args={[1.0, 1.06, 256, 1]} />
          <meshBasicMaterial color={[3, 2.2, 1.4]} transparent opacity={0.9} toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}
