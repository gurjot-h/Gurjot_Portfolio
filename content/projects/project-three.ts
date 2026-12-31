import type { Project } from "../types";

// ✏️  Fill in everything marked TODO. Delete any optional block you don't need.
// Images go in /public/projects/project-three/ — missing images show as labelled
// placeholders while you develop, and are hidden in the production build.

const project: Project = {
  slug: "project-three", // TODO: rename, e.g. "expense-tracker" (also rename the image folder)
  order: 3,
  title: "Project Three", // TODO
  tagline: "One sentence on what the product is, who it’s for and the problem it solves.", // TODO
  year: 2026,
  category: "Team project", // TODO

  planet: { surface: "arrakis", color: "#D9A05B", glow: "#FFB36B" /* image: "/projects/project-three/planet.png" */ },

  cover: { src: "", alt: "TODO: describe the cover image" },

  snapshot: {
    role: "TODO: e.g. UX lead & front-end developer",
    team: "TODO: e.g. 4 people — 2 designers, 2 developers",
    timeline: "TODO: e.g. 8 weeks",
    tools: ["Figma", "Next.js"], // TODO
    outcome: "TODO: one key result",
    contribution: "TODO: I led the research, designed the core flows and built the dashboard.",
  },

  links: {
    live: "", // TODO
    github: "", // TODO
    figmaFile: "", // TODO
    figmaPrototype: "", // TODO: paste the prototype share link
    walkthroughVideo: "", // TODO: e.g. "/projects/project-three/walkthrough.mp4"
  },

  brief: {
    problem: "TODO: the problem statement, in one bold line.",
    goal: "TODO: what success looks like.",
    users: "TODO: who you designed for and how you learned about them.",
    constraints: "TODO: time, team, tech or brief limits.",
  },

  crew: {
    members: [
      { name: "You", role: "TODO: your role", you: true },
      { name: "TODO: teammate", role: "TODO: role" },
    ],
    owned: ["TODO: e.g. User research", "TODO: Design system"],
    coLed: ["TODO: e.g. Usability testing"],
    supported: ["TODO: e.g. Back-end API"],
  },

  flightLog: {
    phases: [
      { name: "Research", summary: "TODO: what happened", myWork: "TODO: what you did", media: { alt: "Research visual" } },
      { name: "Define", summary: "TODO", myWork: "TODO", media: { alt: "Persona / journey map" } },
      { name: "Design", summary: "TODO", myWork: "TODO", media: { alt: "Wireframes" } },
      { name: "Build", summary: "TODO", myWork: "TODO", media: { alt: "Build screenshot" } },
      { name: "Test", summary: "TODO", myWork: "TODO", media: { alt: "Testing session" } },
    ],
    beforeAfter: {
      before: { alt: "Early wireframe" },
      after: { alt: "Final design" },
      caption: "TODO: what changed between the first and final version, and why",
    },
    research: [{ alt: "Persona cards" }, { alt: "User quotes" }, { alt: "Journey map" }],
  },

  decisions: [
    {
      insight: "TODO: e.g. Users abandoned checkout at step 3.",
      decision: "TODO: e.g. I merged steps 2 and 3 into one screen.",
      rejected: "TODO (optional): the option you didn't choose, and why.",
      result: "TODO: e.g. Task time dropped 30% in the second round of testing.",
    },
    { insight: "TODO", decision: "TODO", result: "TODO" },
  ],

  product: {
    hero: { alt: "Main product mockup" },
    hotspots: [
      { x: 30, y: 40, title: "TODO: feature", text: "TODO: why it matters / what you designed" },
      { x: 70, y: 60, title: "TODO: feature", text: "TODO" },
    ],
    gallery: [{ alt: "Screen 1" }, { alt: "Screen 2" }],
    figmaShots: [{ alt: "User flows" }, { alt: "Component library" }, { alt: "Design tokens" }],
  },

  systems: {
    summary: "TODO: how it was built in two sentences.",
    stack: ["Next.js", "React", "TypeScript"], // TODO
    designToCode: { figma: { alt: "Figma frame" }, code: { alt: "Coded component" } },
    architecture: { alt: "Architecture diagram" },
    codeHighlight: {
      title: "TODO: a piece of code you're proud of",
      language: "ts",
      code: "// TODO: paste a short snippet (10–20 lines)",
      explanation: "TODO: what it does and why it was interesting.",
    },
  },

  telemetry: {
    stats: [
      { value: 30, prefix: "−", suffix: "%", label: "TODO: e.g. Task time" },
      { value: 4.6, decimals: 1, suffix: "/5", label: "TODO: e.g. Usability score" },
      { value: 12, label: "TODO: e.g. Users tested" },
    ],
    findings: ["TODO: a key finding or piece of feedback"],
  },

  debrief: {
    worked: "TODO: decisions and habits you'd repeat.",
    differently: "TODO: honest lessons — a strong signal to employers.",
  },
};

export default project;
