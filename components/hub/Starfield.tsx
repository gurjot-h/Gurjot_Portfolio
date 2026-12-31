"use client";
// Twinkling starfield: each star has its own size, speed and phase.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { starDrift } from "./store";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  attribute vec3 aColor;
  varying float vTwinkle;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    vTwinkle = 0.55 + 0.45 * sin(uTime * aSpeed + aPhase);
    vColor = aColor;
    gl_PointSize = aSize * uPixelRatio * (0.8 + 0.4 * vTwinkle) * (300.0 / -mv.z);
  }
`;
const fragmentShader = /* glsl */ `
  varying float vTwinkle;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vTwinkle);
  }
`;

export function Starfield({ count = 2600, radius = 60, depth = 40, animate = true }: { count?: number; radius?: number; depth?: number; animate?: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const stars = useRef<THREE.Points>(null);
  const startAngle = useRef(-starDrift.dir * 0.2); // arriving from another page: drift sideways into place
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3), size = new Float32Array(count), speed = new Float32Array(count), phase = new Float32Array(count), col = new Float32Array(count * 3);
    const palette = ["#ffffff", "#e8f2ff", "#2ad4ff", "#ffffff"].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const r = radius + Math.random() * depth, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
      size[i] = Math.random() < 0.04 ? 5 + Math.random() * 3 : 1.4 + Math.random() * 2;
      speed[i] = 0.4 + Math.random() * 2.2;
      phase[i] = Math.random() * Math.PI * 2;
      const c = palette[Math.random() < 0.1 ? 2 : Math.floor(Math.random() * 2)];
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    g.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, radius, depth]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 } }), []);
  useFrame((s, dt) => {
    if (animate && mat.current) mat.current.uniforms.uTime.value = s.clock.elapsedTime;
    if (animate && stars.current) stars.current.rotation.y *= Math.exp(-3.5 * Math.min(dt, 0.05));
  });
  return (
    <points ref={stars} geometry={geometry} rotation-y={animate ? startAngle.current : 0}>
      <shaderMaterial ref={mat} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}
