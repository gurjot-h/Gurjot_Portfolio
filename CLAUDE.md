# Project context for Claude Code

This is Gurjot's personal design portfolio (designer + front-end developer). It was designed in Figma and first coded in a claude.ai chat; this file carries that context over.

## Goal
An interactive, space-themed portfolio for employers in digital design & development. A 3D "solar system" home hub; each object opens a 2D page. Recruiters must always be able to "skip the tour" to plain 2D pages.

## Figma (source of truth for visuals)
- File: https://www.figma.com/design/sy4x4cw4jJ5QVkmZJUY1bJ  (file key `sy4x4cw4jJ5QVkmZJUY1bJ`)
- Page **Style Guide**: two frames — "Style Guide — Dune Spice (original)" (the chosen direction) and "Style Guide — Blue & Red". Colour variables have two modes with the same names.
- Page **Prototype**: desktop + mobile flows for both palettes. The **Dune / …** frames are the latest: `Dune / Hub` (the user's own 3D layout), `Dune / Projects`, `Dune / Project 01–03` case studies.
- Components worth matching: `Nav Bar / Lensed Glass`, `Nav Link`, `Button` (pill, race-track hover), `Back Rail Button`, `Planet Orb`, `Hover / *`, `Asteroid Field`.
- If the Figma MCP server is connected, read designs from there before changing UI.

## Visual direction (decided)
- Background: near-black `#05060A` with a **sparse** starfield. No nebula/colour haze behind the nav. No red stars.
- Palette **Dune Spice** (default): primary `#FF8A1F`, hover/text-accent `#FFB36B`, secondary fire `#FF4D12`, signal cyan `#2AD4FF`. Blue & Red is the alternate theme (`data-theme="blue-red"`).
- Type: Syncopate Bold (display, uppercase, wide tracking), Space Grotesk (headings/body), JetBrains Mono (HUD labels, uppercase).
- Shapes: buttons and tags fully rounded (pill) to match the pill nav; cards 6–12px radius.
- Nav: lensed glass, edge gradient **cyan on the left → orange on the right** (user rejected the swapped version). Fixed height so hover doesn't resize it. Has a Home link before About; clicking the name opens LinkedIn in a new tab (`site.linkedin`).
- Buttons: hover = slight grow + a signal-colour streak racing once around the border (~0.3s), tail thinning toward the end.
- Hover glows on hub objects are soft (user asked to tone them down). Station and astronaut have no glow.

## Interactions (decided)
- Home planets → each project page directly. Projects page → three thumbnails → project pages.
- Project pages: round glass Back button on the far-left rail (≈20px from edge), breadcrumb above the title, Esc goes back. Section numbers on the far right (≈20px from edge) track scroll.
- Asteroid mini-game: arrow keys + glass arrow buttons; thruster feel — fast then slow to a stop; short warm trail with the tip hidden behind the rock; slight glow while moving.

## Code map
- `content/` — all copy. `projects/*.ts` (typed by `content/types.ts`), `pages.ts`, `site.ts`. Pages render from these; don't hardcode content in components.
- `components/hub/` — R3F scene. Tweak positions in `Scene.tsx` (`ORBITS`), game feel in `Asteroid.tsx` (`IMPULSE`, `DAMPING`).
- `components/case-study/` — case study sections + interactive bits.
- `app/globals.css` — design tokens as CSS variables matching Figma variable names (`--color-accent-primary`, etc.).

## Conventions
- Next.js App Router, TypeScript, plain CSS (no Tailwind). Motion via the `motion` package.
- Respect `prefers-reduced-motion` everywhere; keep the screen-reader link list on Home.
- Keep 3D procedural (no heavy model files) unless asked.

## Working style
The user is a designer who iterates visually in small steps ("a bit more", "too bright", "I liked it before"). Make the change, show it, and keep previous variants easy to restore.
