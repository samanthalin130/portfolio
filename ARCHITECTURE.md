# Samantha Lin portfolio — homepage draft 01

See `HOMEPAGE-HANDOFF.md` for changes and validation requirements. The following original template architecture notes are retained as reference and may describe the pre-customization demo.

# Elias Vent — Astro source (export for creative direction)

This is the unmodified source of the **Elias Vent** Astro theme as it currently
sits on the `redesign/elias-vent` branch of `samanthalin130/portfolio`.
It is the working base for Samantha Lin's portfolio redesign.

Nothing here has been redesigned or repopulated — the content is still the
theme's demo content (Elias Vent, five fictional projects: Pace, Fauna, Lumen,
Halo, Orbit).

- Theme: [Elias Vent](https://github.com/agnilem/elias-vent-astro) by Alex Prokhorov — **MIT**, see `THIRD-PARTY-LICENSES.md`
- Live demo of the untouched theme: https://elias-vent.startfrom.co/
- One line changed from upstream: `site` in `astro.config.mjs` now points at `samanthalin.vercel.app`

**Excluded from this ZIP:** `node_modules/`, `dist/`, `.astro/`, Git history,
environment files and credentials (the project has none), and `legacy/` — the
previous hand-authored single-file site, which stays in the repo.

---

## 1. Stack and dependencies

| | |
|---|---|
| Framework | Astro **7.3.3**, `output: "static"` |
| UI runtime | **None.** No React/Vue/Svelte. Every interaction is a vanilla TypeScript module. |
| Smooth scroll | `lenis` ^1.3.26 |
| Fonts | `@fontsource/sora` (400/500/600/700), self-hosted |
| Sitemap | `@astrojs/sitemap` (excludes `/404`) |
| Optional | `@vercel/analytics`, `@vercel/speed-insights` — both off unless `PUBLIC_VERCEL_ANALYTICS=true` |
| Animation libs | **None.** No GSAP, no Framer Motion, no Three.js. WebGL is written by hand. |

`build.inlineStylesheets: "always"` — CSS is inlined into each page, so first
paint never waits on a stylesheet request.

```bash
npm install
npm run dev     # astro dev
npm run build   # static output to dist/
```

Builds on Node 22 and 24. Deployed via `vercel.json` (framework `astro`,
output `dist/`).

---

## 2. Component architecture

```
src/
├── pages/
│   ├── index.astro            homepage — composes the sections, nothing else
│   ├── projects/[slug].astro  one case study page per Markdown file
│   ├── 404.astro
│   └── robots.txt.ts
├── layouts/
│   └── Base.astro             <head>, meta/OG, fonts, global.css, script entry
├── components/
│   ├── Topbar.astro           sticky nav, desktop + phone menu
│   ├── Icon.astro             inline SVG icon set
│   ├── ScrollWords.astro      splits text into word spans for scroll reveal
│   ├── ScrollFade.astro       wraps a block for scroll reveal
│   ├── ScrollRing.astro       images arranged around a spinning circle
│   ├── StoreCard.astro        theme-store badge (off unless PUBLIC_STORE_BADGE=true)
│   ├── GoogleAnalytics.astro  renders nothing unless PUBLIC_GA_ID is set
│   └── sections/              Hero, About, Awards, Principles, Ticker,
│                              Services, Gallery, FAQ, Contact, Footer
├── content/
│   ├── projects/*.md          one file per case study
│   └── site.json              all homepage copy, nav, socials, section data
├── content.config.ts          Zod schema for the projects collection
├── lib/site.ts                exports `site` (site.json) and `getProjects()`
├── scripts/                   all behaviour (see §4)
└── styles/global.css          design tokens, type scale, every section's CSS
```

**Content and presentation are already separated.** `site.json` and
`content/projects/*.md` hold the words; the `.astro` components hold the markup;
`global.css` holds the look; `scripts/` holds the motion. Changing content
should not require touching the other three.

### The projects collection

`content.config.ts` defines a Zod schema. Every `src/content/projects/*.md`
must supply all of these or the build fails:

```
title, category, order, role, timeline, year,
overview, challenge,
cover, coverAlt, showcase, showcaseAlt, heroImage, heroAlt
```

`order` controls both the homepage carousel sequence and the "next project"
chain. Markdown body is optional — when present it renders into the Overview
column of the case study page.

### How the homepage is assembled

`index.astro` is 29 lines and holds no content of its own:

```astro
<Base>
  <Topbar path="/" />
  <main>
    <Hero />      <!-- WebGL carousel, slides built from the projects collection -->
    <About />     <!-- parallax portrait + statement -->
    <Awards />    <!-- hover rows, cover image follows the cursor -->
    <Principles /><!-- flip cards -->
    <Ticker />    <!-- marquee -->
    <Services />  <!-- pinned stage, scroll selects the service -->
    <Gallery />   <!-- pinned stage, images fly toward the viewer -->
    <FAQ />       <!-- accordion -->
    <Contact />   <!-- form with button states, no backend -->
  </main>
  <Footer />      <!-- WebGL liquid-gradient shader + auto-fit wordmark -->
</Base>
```

Each section component reads its own data from `site.json` (via `lib/site.ts`)
and emits markup carrying `data-*` hooks. **Reordering or removing a section is
a one-line change in `index.astro`** — the matching motion module no-ops when
its markup is absent.

`[slug].astro` reuses `Base`, `Topbar`, `Contact` and `Footer`, so global
navigation stays identical across the homepage and every project page.

---

## 3. Styling

`src/styles/global.css` (393 lines) is the single stylesheet. It opens with the
design tokens:

```css
--white --black --grey --grey-50 --white-20/40/60 --success --error --black-50
--c1 … --c5                       /* the five footer-shader colour stops */
--ease-out --ease-in-out --ease-soft
--font: "Sora", …
```

Type scale is class-based, not element-based: `.h1 .h2 .h3 .h4 .body .body-sb
.caption`, each restated at two breakpoints — **≤1199px** and **≤809px**
(809 is also the phone/desktop cutoff used in JS). Layout container is
`.container`, max-width 1240px.

The rest of the file is grouped by section with comment banners
(`/* ---------- Topbar ---------- */` etc.), in the same order the sections
appear on the page.

> For per-project visual identities: the tokens are plain CSS custom properties
> on `:root`, so a project page can override them on a scoping class or element
> without forking the stylesheet. Nothing in the motion layer reads colour
> values from JS except the footer shader, which reads `--c1`…`--c5`.

---

## 4. Animation system

### Entry point

`src/scripts/entry.ts` imports every behaviour module in page order and is
loaded once from `Base.astro`:

```ts
import "./fx/topbar";  import "./fx/scroll-ring"; import "./fx/hero";
import "./reveal";     import "./fx/about";       import "./fx/awards";
import "./fx/principles"; import "./fx/ticker";   import "./fx/services";
import "./fx/gallery"; import "./fx/faq";         import "./fx/contact";
import "./fx/footer";  import "./smooth-scroll";  // smooth scroll last
```

Each module queries for its own markup and **does nothing if that markup is not
on the page** — which is how one bundle serves both the homepage and the case
study pages.

### Shared primitives — `scripts/lib.ts`

| Export | What it does |
|---|---|
| `reducedMotion()` | `prefers-reduced-motion: reduce` check — honoured by every module |
| `onScrollFrame(fn)` | rAF-throttled scroll + resize listener, runs once immediately |
| `whenNear(el, fn, screens=2)` | IntersectionObserver; defers expensive set-up until ~2 viewports away |
| `afterPaint(fn)` | defers work past the first paint |
| `scrollToY(y)` | Lenis-aware programmatic scroll |
| `Spring` | physical spring (stiffness / damping / mass), same model as framer-motion's `useSpring`; call `step(dt)` per frame |
| `clamp(v, lo, hi)` | — |

Lenis is instantiated in `smooth-scroll.ts` with `lerp: 0.1` and exposed as
`window.__lenis`. It is skipped entirely under reduced motion.

### Scroll reveals — `scripts/reveal.ts`

Two scrubbed (not triggered) reveals, both reversible on scroll-up:

- `.sw` word spans — opacity 0→1, blur 26px→0, between 95% and 52% of viewport height, cubic ease-out
- `.sf` blocks — opacity, blur 14px→0, drift up 14px, between 102% and 42% of viewport height, smootherstep

Authored via `<ScrollWords text="…" />` and `<ScrollFade>…</ScrollFade>`.

### The three heavy pieces

**`carousel.ts` (349 lines) — hero.** A pinned stage where one smoothed scroll
value drives the WebGL cover planes and the HTML title overlay together. Covers
are planes mapped onto a cylinder with a liquid + chromatic-aberration shader
that reacts to scroll velocity. Titles move 1:1 and reveal letter by letter;
images trail slightly. Config block at the top (`curve 1.4`, `parallax 0.8`,
`smoothness 0.16`, `distortion 2.6`, `chroma 1.3`, `radius 20`, `tint 0.4`).
**Falls back to stacked `<img>`s when WebGL is unavailable** — that fallback
markup is already in `Hero.astro` (`.pc-fallback`). Initialised after first
paint so shader compilation never blocks it.

**`orbit.ts` (145 lines) — gallery.** Images fly from deep in the page toward
the viewer along golden-angle lanes as the pinned section scrolls, smoothed
with a spring (80/24/0.6), plus cursor parallax on desktop. 12 cards. Built
only when the section is two screens away.

**`shader.ts` (405 lines) — footer.** A WebGL2 liquid-gradient shader using the
five `--c1`…`--c5` stops. Renders at half resolution, and only while on screen.
Under reduced motion it draws a single still frame. Compiles when the footer is
two screens away.

### Per-section modules — `scripts/fx/`

| Module | Behaviour |
|---|---|
| `topbar.ts` | always visible over the hero; past it, hides on scroll-down and reveals on scroll-up (spring 520/42/0.7, y 0→−120px). Stays open with the phone menu. |
| `about.ts` | portrait parallax — drifts against scroll up to 210px while zooming to 124% |
| `awards.ts` | ≥1200px with hover: hovering a row brightens it and the cover follows the cursor on a spring (420/40/0.6). Below that, cover shows inline via CSS. |
| `principles.ts` | card flip — hover on pointer devices, tap to toggle on touch; 0.6s, perspective 1400 |
| `ticker.ts` | marquee at 50px/s; duration recomputed by `ResizeObserver` |
| `services.ts` | pinned 100vh stage; scroll progress selects the service. Clicking a name smooth-scrolls to its slice, so scroll stays the single source of truth. |
| `gallery.ts` | lazily initialises `orbit.ts` |
| `faq.ts` | accordion, one open at a time; clip-path animation reproduces Framer's layout animation (0.3s) |
| `contact.ts` | submit button states: Default / Loading / Success / Error. **No backend** — resolves to Success after 1.2s. Wire a form service here. |
| `footer.ts` | lazily initialises `shader.ts`; auto-fits the wordmark to the container width |
| `scroll-ring.ts` | `ScrollRing.astro` — wheel/touch spins the ring, gentle idle spin, radius fitted to the box |

### Conventions worth preserving

1. **Every module checks `reducedMotion()`** and degrades to a static or
   instant state. Please keep this in anything handed back.
2. **Expensive work is deferred** — `whenNear` for WebGL, `afterPaint` for the
   carousel. Nothing heavy runs at page load.
3. **Markup and behaviour are coupled only by `data-*` attributes and a few
   class names** (`.sw`, `.sf`, `.pc-*`, `[data-carousel]`, `[data-orbit]`,
   `[data-shader]`, `[data-awards]`, `[data-services]`, `[data-faq]`,
   `[data-ticker]`, `[data-pcard]`, `[data-parallax]`, `[data-topbar]`).
   Restyling is safe; renaming these hooks will silently break the motion.
4. Scripts are shared with the theme's Next.js port, which is why behaviour
   lives in `scripts/` rather than inside the components.

---

## 5. Where to make which change

| To change… | Edit |
|---|---|
| Any homepage words, nav, socials, section data | `src/content/site.json` |
| A case study's fields or body | `src/content/projects/<slug>.md` |
| Which fields a case study must have | `src/content.config.ts` (Zod schema) |
| Section order, or removing a section | `src/pages/index.astro` |
| Case study page structure | `src/pages/projects/[slug].astro` |
| Colour, type, spacing, per-section look | `src/styles/global.css` |
| Motion parameters | the `CFG` block or constants at the top of the relevant `scripts/` module |
| Images | `public/assets/` + the path referenced in `site.json` or the project's `.md` |

---

## 6. Known constraints

- **The hero carousel is built for five slides.** `Hero.astro` derives them
  from the projects collection, so the count follows the number of Markdown
  files; the cylinder geometry reads sparse with very few covers.
- **Case study pages share one template and one stylesheet.** Independent
  per-project visual identities need either a theme token scope or a
  per-project layout — that hook does not exist upstream and has not been added.
- **The contact form has no backend.**
- **All imagery in `public/assets/` is the theme's demo imagery** and is
  placeholder material, not licensed for Samantha's production use.
- Analytics, the store badge and Google Analytics are all env-gated and
  inactive in this copy.
