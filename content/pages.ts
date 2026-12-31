// ✏️  Content for About, Skills, Blueprint and Contact. Replace every TODO.
import type { Media } from "./types";

export const about = {
  title: "Mission Log",
  intro: "TODO: Two or three sentences about who you are, what you design and build, and what you care about.",
  photo: { src: "", alt: "Portrait of you" } as Media, // e.g. "/about/portrait.jpg"
  story: [
    "TODO: How you got into design and development.",
    "TODO: What you love working on, and the kind of team you want to join.",
  ],
  principles: [
    { title: "TODO: Principle", text: "TODO: One sentence on how this shows up in your work." },
    { title: "TODO: Principle", text: "TODO" },
    { title: "TODO: Principle", text: "TODO" },
  ],
  trajectory: [
    { when: "2026", what: "TODO: e.g. Diploma — Digital Design & Development", where: "TODO: e.g. BCIT" },
    { when: "2025", what: "TODO: e.g. Freelance designer", where: "TODO" },
  ],
  now: ["TODO: What you're learning right now", "TODO: What you're building on the side"],
};

/** Skills: each group becomes a constellation. A skill links to every project
 *  whose snapshot.tools or systems.stack contains the same name. */
export const skills = {
  intro: "TODO: One sentence on how your design and development skills work together.",
  groups: [
    { name: "Design", skills: ["UX research", "User flows", "Wireframing", "Prototyping", "UI design", "Design systems", "Usability testing"] },
    { name: "Development", skills: ["HTML & CSS", "JavaScript", "TypeScript", "React", "Next.js", "Three.js"] },
    { name: "Tools", skills: ["Figma", "GitHub", "VS Code", "Vercel"] },
  ],
};

export const blueprint = {
  intro: "How this site was designed and built — from the first moodboard in Figma to the 3D scene you just flew through.",
  concept: "TODO: The idea behind the interstellar theme, and the references you pulled from (Interstellar, Dune, Blade Runner 2049).",
  moodboard: { src: "", alt: "Moodboard" } as Media,
  decisions: [
    { title: "A skip-the-tour exit", text: "The 3D hub is the hook, but recruiters skim. Every page is one click away in 2D." },
    { title: "Glass that bends space", text: "The lensed-glass nav echoes the black hole: light bending around mass." },
    { title: "One accent, used sparingly", text: "Spice orange carries every action; cyan is reserved for live, interactive states." },
  ],
  accessibility: [
    "Every 3D destination has a keyboard- and screen-reader-friendly link",
    "Respects “reduce motion”: the scene stops animating and scroll effects turn off",
    "Text contrast above 4.5:1 on all accent colours",
    "Visible focus rings and Esc-to-go-back on project pages",
  ],
  performance: [
    "3D scene loads only in the browser, after the page is interactive",
    "Planets, station, astronaut and asteroid are generated in code — no heavy models",
    "Pixel ratio capped at 2× and post-processing kept light",
  ],
  process: { src: "", alt: "Figma style guide next to the coded components" } as Media,
};

export const contact = {
  title: "Transmission",
  intro: "TODO: Open to junior UX/UI and front-end roles, freelance work and collaborations. Send a signal.",
  availability: "TODO: e.g. Available from May 2026 · Vancouver, BC",
};
