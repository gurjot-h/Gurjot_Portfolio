"use client";
// Text label that floats under a 3D object. Drawn as plain HTML over the canvas so it stays crisp.
import { useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const v = new THREE.Vector3();

export function HubLabel({ text, hovered, offset }: { text: string; hovered: boolean; offset: number }) {
  const anchor = useRef<THREE.Group>(null);
  const span = useRef<HTMLSpanElement | null>(null);
  const canvas = useThree((s) => s.gl.domElement);

  useLayoutEffect(() => {
    const el = document.createElement("span");
    el.style.cssText = "position:absolute;top:0;left:0;pointer-events:none;visibility:hidden;z-index:1";
    canvas.parentElement?.appendChild(el);
    span.current = el;
    return () => { el.remove(); span.current = null; };
  }, [canvas]);

  useLayoutEffect(() => {
    if (!span.current) return;
    span.current.textContent = text;
    span.current.className = `hub-label ${hovered ? "is-hovered" : ""}`;
  }, [text, hovered, canvas]);

  useFrame(({ camera, size }) => {
    if (!anchor.current || !span.current) return;
    anchor.current.getWorldPosition(v).project(camera);
    span.current.style.visibility = v.z < 1 ? "visible" : "hidden";
    span.current.style.transform = `translate3d(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px, 0) translate(-50%, -50%)`;
  });

  return <group ref={anchor} position={[0, -offset, 0]} />;
}
