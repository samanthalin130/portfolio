# Design system

Three visual systems live in this repository on purpose. The homepage is
deliberately neutral so each project's identity can be loud. **Do not harmonise
them.**

## 1. Homepage — neutral gallery

The vendored Elias Vent system, kept. Charcoal and white, with the theme's
gradient accents used sparingly.

Tokens as defined in `src/styles/global.css`:

| Token | Value |
|---|---|
| `--black` | `rgb(18, 18, 18)` |
| `--white` | `rgb(255, 255, 255)` |
| `--grey` | `rgb(230, 230, 230)` |
| `--grey-50` | `rgba(230, 230, 230, 0.05)` |
| `--white-20/40/60` | white at 0.2 / 0.4 / 0.6 |
| `--black-50` | `rgba(18, 18, 18, 0.5)` |
| `--success` / `--error` | `rgb(53, 199, 90)` / `rgb(237, 50, 59)` |
| Accents `--c1`…`--c5` | `rgb(245,121,74)`, `rgb(245,96,120)`, `rgb(233,86,154)`, `rgb(154,95,208)`, `rgb(90,78,200)` |

Typography: `--font: "Sora"`, self-hosted via `@fontsource/sora` at weights
400/500/600/700, with a system-sans fallback stack. Sora is the homepage's only
typeface — it is part of the template's identity and is not to be swapped
without an approved decision.

Easing: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`,
`--ease-in-out: cubic-bezier(0.44, 0, 0.56, 1)`,
`--ease-soft: cubic-bezier(0.45, 0, 0.55, 1)`. Use these, not new curves.

Spacing and scale follow the template's existing rhythm. Match neighbouring
sections rather than introducing a new scale.

## 2. AuraPod AI — elegant wellness

Warm amber and ivory. Cream editorial surfaces with dark product panels.
Cinematic photography; immersive editorial storytelling.

Fraunces for headings, Inter for body at 18px / 1.75 line-height, JetBrains Mono
for technical detail. Amber accent.

The approved baseline is **V6**, served as a static page at
`public/case-studies/aurapod-v6.html`. Its motion is approved and preserved:
typewriter hero, interactive 10-state simulator, swipeable iPad carousel,
animated architecture SVG. Integrating V6 into the Astro shared shell is a later
task (`A-3`) and must not change the visual result.

The AuraPod product frontend itself (iPad PWA + MacBook projector) uses a
separate "Liquid Glass v4" system — Playfair Display and Sen, warm calm-hills
background, glassmorphism cards. That is the *product's* system, shown in
screenshots; it is not the case study page's system.

## 3. Crown Analysis — neuroscience technical

Dark navy ground, electronic blue and purple. Technical, instrument-like
interfaces; data-visualisation character.

Current state: the project page uses one piece of **original abstract wave
artwork** for cover, showcase and hero. It is explicitly decorative and
explicitly **not** measured EEG data or a product screenshot — the alt text says
so and must keep saying so. Real screenshots are task `AS-2`.

## Motion principles

- **Preserve the template's motion architecture.** WebGL cylinder carousel,
  Lenis smooth scroll, scroll-driven reveals (`IntersectionObserver`), principles
  flip, shader footer. Do not refactor working motion for tidiness.
- Motion is one small vanilla TS module per behaviour, loaded by
  `src/scripts/entry.ts`. Add behaviour the same way; do not introduce an
  animation library.
- Motion serves legibility. It never blocks reading, never delays the first
  meaningful paint, and never gates navigation.
- **Every motion-heavy section must degrade under `prefers-reduced-motion`** —
  degrade, not break. WebGL needs a working non-WebGL fallback; the carousel is
  the known case.
- Interaction is skippable. Direct project links exist so a recruiter can bypass
  the scroll experience entirely.

## Accessibility baseline

Non-negotiable, and checked before every pull request: visible focus states,
full keyboard navigation including the mobile menu, honest alt text on every
image, AA contrast on text, and no information carried by colour alone.
