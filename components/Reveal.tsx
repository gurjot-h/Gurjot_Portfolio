"use client";
// Scroll-triggered entrance animation, like objects drifting into view in space.
// Content fades in, rises slightly and comes into focus once, as it enters the screen.
//
// Usage:
//   <Reveal><h2>Mission Brief</h2></Reveal>
//   <RevealGroup>              // children animate one after another
//     <Reveal>Card 1</Reveal>
//     <Reveal>Card 2</Reveal>
//   </RevealGroup>

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] }, // same fast-to-slow curve as the asteroid
  },
};

export function Reveal({ children, className }: { children?: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, className, stagger = 0.08 }: { children?: ReactNode; className?: string; stagger?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}
