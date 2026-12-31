# Portfolio — Next.js

Space-themed portfolio built from the Figma style guide and prototype: a 3D interactive hub (React Three Fiber), case-study project pages, and About / Skills / Blueprint / Contact. **Content lives in `/content` — you only edit those files.**

## Open in VS Code

1. Unzip `portfolio` somewhere like `Documents/`.
2. In VS Code: **File → Open Folder…** → choose the `portfolio` folder (or run `code portfolio` in a terminal).
3. Accept the recommended extensions when prompted (Prettier, ESLint, GLSL highlighting).
4. Open the terminal (**View → Terminal**) and run the commands below.

Requires **Node.js 20+** (check with `node -v`).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Fill in your projects

1. Open `content/projects/project-one.ts` (and `-two`, `-three`).
2. Replace every `TODO`. The comments explain what each field is for.
3. Put images in `public/projects/<slug>/` and point to them, e.g.
   `{ src: "/projects/project-one/wireframes.png", alt: "Low-fi wireframes" }`.
4. Save — the page updates instantly.

**Placeholders:** any image with an empty `src` shows as a dashed "Add image · …" box while you develop, so you can see where content goes. In the production build (`npm run build`) empty images are hidden.

**Optional sections:** delete `beforeAfter`, `research`, `hotspots`, `gallery`, `figmaShots`, `designToCode`, `architecture`, `codeHighlight` or `findings` if you don't have them — the section adapts. Empty `decisions` or `telemetry` hide those sections and their numbers in the progress rail.

**Renaming a project URL:** change `slug` (e.g. `"expense-tracker"`) and rename its image folder to match.

### Tips for each section

| Section | Field | Write |
|---|---|---|
| Hero | `tagline` | What it is, who it's for, the problem — one sentence |
| Snapshot | `contribution` | One line starting with "I…" |
| Mission Brief | `brief.problem` | One bold, memorable line |
| Crew | `owned / coLed / supported` | Short labels: "User research", "Design system" |
| Flight Log | `phases[].myWork` | What *you* did in that phase |
| Key Decisions | `insight → decision → result` | The strongest UX signal you can give |
| Product | `hotspots` | `x`/`y` are % positions over the hero image |
| Product | `links.figmaPrototype` | Figma → Share prototype → copy link. Set access to "Anyone with the link" |
| Telemetry | `stats` | Numbers count up on scroll; use `prefix`/`suffix` for −, %, /5 |
| Debrief | `differently` | Honest lessons — employers value this |

### Planets
Each project has a CSS planet in `planet.color` / `planet.glow`. To use a render instead, export a PNG on a **black background** to `public/projects/<slug>/planet.png` and set `planet.image`.

## The 3D home hub

`components/hub/` — everything is generated in code (no 3D model files):

| File | What it is |
|---|---|
| `Scene.tsx` | Layout, lights, camera, bloom. **Tweak `ORBITS` and object positions here** |
| `BlackHole.tsx` | Gargantua-style black hole: disk shader, lensed halo, photon ring |
| `Planet3D.tsx` | Project planets: generated surface, atmosphere, hover spin + glow |
| `Station.tsx`, `Astronaut.tsx` | Built from primitives; hover makes them turn/tumble faster |
| `Asteroid.tsx` | The mini-game: thruster impulse, damping, trail. Tune `IMPULSE` / `DAMPING` |
| `Hub.tsx` | Loads the scene, arrow controls, keyboard, screen-reader links, 2D fallback |

Planet colours and look come from each project's `planet` field (`surface: "gas" | "ice" | "desert"`).
Clicking the black hole → About, planets → their project, station → Blueprint, asteroid → Skills, astronaut → Contact.

## Other pages
Edit `content/pages.ts` for About (story, principles, timeline), Skills (groups — skills auto-link to projects that list them in `tools`/`stack`), Blueprint and Contact. Put your portrait in `public/about/` and résumé at `public/resume.pdf`.

## Deploy
Push to GitHub and import the repo on [vercel.com](https://vercel.com) — no settings needed.

## Your details & theme
Edit `content/site.ts` — name, email, links, and `theme: "dune"` or `"blue-red"` to switch palettes.

## What's where

```
app/
  page.tsx                 Home — 3D hub
  projects/page.tsx        Projects grid (three thumbnails)
  projects/[slug]/page.tsx Case study template (don't need to edit)
  globals.css              Design tokens from the Figma style guide
components/
  case-study/Sections.tsx  Every case study section
  case-study/Interactive.tsx  Before/after slider, hotspots, Figma embed
  ProgressHUD.tsx          Section numbers that track your scroll
  BackButton.tsx           Left-rail back button (+ Esc)
  Reveal.tsx, CountUp.tsx  Scroll animations
  hub/                     3D home scene
content/
  projects/*.ts            ✏️ your project content
  pages.ts                 ✏️ About, Skills, Blueprint, Contact
  site.ts                  ✏️ your details
```

All animations respect "reduce motion" settings.
