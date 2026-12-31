"use client";
// Number that counts up when it scrolls into view — for the Telemetry stats.
//
// Usage:
//   <CountUp to={30} prefix="−" suffix="%" />
//   <CountUp to={4.6} decimals={1} suffix="/5" />

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export function CountUp({
  to, from = 0, decimals = 0, prefix = "", suffix = "", duration = 1.6,
}: {
  to: number; from?: number; decimals?: number; prefix?: string; suffix?: string; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : from);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(from, to, {
      duration,
      ease: [0.25, 1, 0.5, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [inView, reduce, from, to, duration]);

  return (
    <span ref={ref} aria-label={`${prefix}${to.toFixed(decimals)}${suffix}`}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
