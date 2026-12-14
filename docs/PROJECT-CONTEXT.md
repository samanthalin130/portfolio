# Project context

## Objective

A portfolio that gets Samantha Lin hired into AI product design, AI adoption and
enablement, UX and design research, or an equivalent new-grad role — primarily
remote or hybrid in the US, with a return to San Francisco from Barcelona.

The differentiator the site must communicate: a psychology, sociology and
frontline behavioural/clinical background applied to AI and interaction design.
Not a designer who read about human behaviour — someone who worked with people
under stress and then built systems for them.

## Audience, in priority order

1. **Recruiters and hiring managers** — skimming, 30–90 seconds, often mobile.
   They need role, level, proof, and a way to make contact, fast.
2. **Design and research leads** — will actually read one case study end to end
   and judge rigour and decision-making.
3. **Academic and research contacts** — care about method and evidence base.

Consequence: the homepage must deliver positioning and two credible projects
above the depth. Depth lives on the case study pages.

## Flagship projects

**AuraPod AI** — M.A. thesis at Elisava/UVic-UCC, submitted June 2026. A solo
affective-computing system: multimodal voice/text classification onto the PAD
model via the Gemini API, a deterministic weighted-Euclidean resolver across 10
regulatory states, and 10 research-based sensory recipes (binaural beats,
aromatherapy, projected scenery, guided breathing). Self-taught Python and
FastAPI. 160+ pytest tests, 104 verified peer-reviewed sources, evaluated with
40+ users at the Elisava graduate show. V6 is the approved development baseline.

**Crown Analysis** — independent research since March 2026 on consumer EEG
(Neurosity Crown) and adaptive AI interfaces, conducted *for* GFT Digital
Innovation Lab as independent research — **not employment, not an internship,
not a partnership.** Published as a public research site and two MIT-licensed
open-source tools (a session logger and a client-side session interpreter with a
source-citing Q&A guide).

Smaller explorations stay text-only until authentic assets exist.

## History

- Original portfolio: a hand-authored single-file `index.html`, still on `main`,
  still serving `samanthalin.vercel.app`.
- August 2026: licensed as all-rights-reserved, source published for review.
- Late 2026: redesign begun on the Elias Vent Astro theme (MIT) on
  `redesign/elias-vent`. Theme vendored unmodified with its motion intact.
- December 2026: homepage draft 01 landed on the redesign branch — real
  positioning copy, education rows, two flagship project entries, AuraPod
  imagery, V6 case study copied in as a static page. Produced by ChatGPT from a
  source export; never built or browser-tested in that environment.
- 2026-12-08: build verified working on Node 22; privacy boundary verified;
  this documentation structure established.

## Architecture

Astro 7.3.3, `output: "static"`, **no UI framework runtime**. Every interaction
is a small vanilla TypeScript module under `src/scripts/`. No GSAP, no Framer
Motion, no Three.js — the WebGL is hand-written.

```
src/
  pages/            index.astro, projects/[slug].astro, 404.astro, robots.txt.ts
  layouts/          Base.astro — head, fonts, script entry
  components/       Topbar, Icon, ScrollFade/Ring/Words, StoreCard
    sections/       Hero, About, Awards, Principles, Ticker, Services,
                    Gallery, Explorations, FAQ, Contact, Footer
  content/
    projects/       one Markdown file per case study → /projects/<slug>
    site.json       name, role, nav, socials, section copy
  scripts/          entry.ts loads every behaviour module
    fx/             per-section motion
  styles/global.css
public/assets/      imagery — PUBLICLY SERVED
public/case-studies/aurapod-v6.html   static V6 page — PUBLICLY SERVED
legacy/             previous single-file site, content reference, excluded from build
docs/               internal collaboration docs — NOT built, NOT deployed
```

Dependencies: `astro`, `@astrojs/sitemap`, `@fontsource/sora`, `lenis`,
`@vercel/analytics`, `@vercel/speed-insights` (analytics off unless
`PUBLIC_VERCEL_ANALYTICS=true`). `build.inlineStylesheets: "always"` — CSS is
inlined so first paint never waits on a stylesheet.

## Current status (2026-12-08)

| | |
|---|---|
| Production | `main`, single-file site, live, untouched |
| Redesign | `redesign/elias-vent`, builds clean, 4 pages, preview only |
| Homepage | Draft 01 — real copy in place; orbit gallery not mounted; `gallery.images` empty; `socials` empty; `email` empty |
| AuraPod page | `/projects/aurapod/` renders; deep case study is the separate static V6 page |
| Crown page | `/projects/crown-analysis/` renders; **all three images are the same placeholder artwork** |
| Blocking publication | Confirmed degree title, contact email, LinkedIn URL, resume PDF, real Crown imagery, portrait |

Open items are tracked in `TASKS.md`; the live state is in `AI-HANDOFF.md`.
