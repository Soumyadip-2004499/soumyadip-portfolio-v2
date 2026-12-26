# soumyadip-portfolio-v2

Retro CRT & analog turntable portfolio for **Soumyadip Chattopadhyay** — AI Developer, Cloud & DevOps Engineer, and IEEE-published researcher. Built with React 19, Vite, TypeScript, Tailwind CSS v4, and Framer Motion.

## Features

- **CRT Shell & Tactile Micro-Interactions** — Rounded monitor bezel with subtle scanlines, vignette, custom spring cursor badges, live session timer, live IST clock, `Ctrl+K` / `Cmd+K` Command Palette, procedural Web Audio UI SFX (with mute toggle), and a Konami code phosphor hyperdrive Easter egg.
- **Button-to-Screen Radial Theme Transition** — Switches between **Dark CRT Phosphor** (`#0B0C0F` / `#E8F020`) and **Light Studio Paper** (`#F4F1E8` / `#4C5E00` + `#D9E519`) using a circular View Transitions API ripple expanding directly from the clicked toggle button.
- **Profile View (`/`)** — 3D-tilting VHS sleeve portrait card, social links (GitHub, LinkedIn, IEEE Xplore, Scopus, Email), quick-note form linked to the direct email compose modal, telemetry strip, hover/click experience & stack highlights with a floating detail card (zero layout shift), and Resume PDF link.
- **Projects View (`/projects`)** — Curved VHS tape arc carousel across 12 flagship builds with category filtering, wheel/drag/keyboard navigation, an `ARCHIVE GRID` view listing 6 additional repositories, and CRT power-on jitter spec modals (including a toggleable R² regression chart for *CropSense AI*).
- **Tech Stack Globe (`/stack`)** — Interactive drag-to-orbit 3D wireframe globe showcasing 20 core technologies across Languages, Web & API, AI & Vision, Cloud & DevOps, and Databases, with an `INDEX GRID` view for all 26 stack entries and click-to-inspect modals linked directly to related projects.
- **Certs & Research Globe (`/certs`)** — Interactive drag-to-orbit 3D wireframe canvas globe and top marquee ticker displaying 10 archival plates (7 verified AWS, Oracle, SAP & ServiceNow certifications, IEEE Xplore paper, Scopus author record, and GitHub profile), `INDEX GRID` toggle, one-click Credential ID copy, and embedded certificate PDF preview.
- **Music Turntable (`/music`)** — Retro vinyl deck with draggable/scrollable rotary volume knob (default `35%`), animated SVG tonearm with live elapsed timer hub, spinning vinyl platter with deep grooves, tactile 3D transport buttons, full-song scrubber, animated equalizer bars, persistent footer mini player, and a concave **circular arc playlist wheel** (orbital record dial on mobile) playing your 11 local full-length tracks from `public/music/`, starting softly on **`Co2`**.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling & Motion:** Tailwind CSS v4, Framer Motion
- **Icons & Fonts:** Lucide React, Instrument Serif, JetBrains Mono, Plus Jakarta Sans
- **Audio & Graphics:** HTML5 Canvas (3D wireframe globe), Web Audio API (procedural lo-fi synth & UI SFX)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
soumyadip-portfolio-v2/
├── public/
│   ├── certificates/     # Verified certification PDFs
│   ├── images/           # Profile portrait & project artwork
│   └── resume.pdf
├── src/
│   ├── components/       # Profile, Projects, CertsGlobe, Music, Modals, CommandPalette, CustomCursor
│   ├── context/          # ThemeContext (radial ripple) & MusicContext (persistent player)
│   ├── data/             # profile, projects, certifications, music
│   ├── utils/            # lofiEngine.ts & sfx.ts (Web Audio API)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── vercel.json           # SPA rewrite for /projects, /certs, /music
└── package.json
```

## Deployment (Vercel)

Connect this GitHub repository to Vercel with the default Vite preset (`npm run build` → `dist`). The included `vercel.json` handles SPA rewrites so refreshing `/projects`, `/certs`, or `/music` loads cleanly.

## License

Personal portfolio source code. Commercial track previews and album artwork remain the property of their respective rights holders and are streamed directly via Apple Music's public endpoints without redistribution.
