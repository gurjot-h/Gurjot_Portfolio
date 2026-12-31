// The shape of one project. Every field you fill in shows up on the page;
// optional fields you leave out simply don't render.

export type Media = {
  /** Path in /public, e.g. "/projects/project-one/cover.jpg", or a full URL */
  src?: string;
  alt: string;
  type?: "image" | "video"; // default "image"; videos autoplay muted on loop
  poster?: string; // poster image for videos
  caption?: string;
};

export type Hotspot = {
  /** Position over the hero image, in % from the top-left corner */
  x: number;
  y: number;
  title: string;
  text: string;
};

export type Stat = {
  value: number;
  label: string;
  prefix?: string; // e.g. "−" or "$"
  suffix?: string; // e.g. "%" or "/5"
  decimals?: number;
};

export type Project = {
  slug: string; // URL: /projects/<slug>
  order: number; // 1, 2, 3 — order on the Projects page and Home planets
  title: string;
  tagline: string; // one sentence: what it is, who it's for, what problem it solves
  year: number;
  category?: string; // e.g. "Team project · BCIT" or "Client project"

  /** The project's planet — used on Home, the Projects grid and the page hero */
  planet: {
    color: string; // main surface colour
    glow: string; // glow colour behind it
    image?: string; // optional render for 2D cards, e.g. "/projects/project-one/planet.png" (black background)
    surface?: "gas" | "ice" | "desert" | "arrakis" | "earth"; // look of the planet ("arrakis" and "earth" are detailed in 2D too)
  };

  cover?: Media; // big image for the Projects grid card

  snapshot: {
    role: string; // "UX lead & front-end developer"
    team: string; // "4 people — 2 designers, 2 developers"
    timeline: string; // "8 weeks"
    tools: string[]; // ["Figma", "Next.js", "Supabase"]
    outcome: string; // one key result
    contribution: string; // one line: what YOU did
  };

  links: {
    live?: string;
    github?: string;
    figmaFile?: string;
    /** The share link of your Figma prototype ("Share prototype" → copy link) */
    figmaPrototype?: string;
    walkthroughVideo?: string; // path or URL to a short screen recording
  };

  brief: {
    problem: string; // one bold line
    goal: string;
    users: string;
    constraints: string;
  };

  crew: {
    members: { name: string; role: string; you?: boolean }[];
    owned: string[]; // things you owned end to end
    coLed: string[]; // things you shared
    supported: string[]; // things you helped with
  };

  flightLog: {
    phases: { name: string; summary: string; myWork: string; media?: Media }[];
    beforeAfter?: { before: Media; after: Media; caption?: string };
    research?: Media[]; // persona cards, quotes, journey map, affinity map…
  };

  decisions: {
    insight: string; // what research/testing showed
    decision: string; // what you chose
    rejected?: string; // the option you didn't pick, and why
    result: string; // what changed
  }[];

  product: {
    hero?: Media; // main mockup
    hotspots?: Hotspot[]; // annotated features over the hero
    gallery?: Media[]; // more screens
    figmaShots?: Media[]; // curated shots of your Figma file: flows, components, tokens
  };

  systems: {
    summary: string;
    stack: string[];
    designToCode?: { figma: Media; code: Media };
    architecture?: Media;
    codeHighlight?: { title: string; language: string; code: string; explanation: string };
  };

  telemetry: {
    stats: Stat[];
    findings?: string[]; // usability findings or feedback
  };

  debrief: {
    worked: string;
    differently: string;
  };
};
