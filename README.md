# Portfolio — redesign branch

Work-in-progress rebuild of [samanthalin.vercel.app](https://samanthalin.vercel.app/)
on the [Elias Vent](https://github.com/agnilem/elias-vent-astro) Astro theme (MIT).

**Production is unaffected.** `main` still holds the hand-authored single-file
site and is what `samanthalin.vercel.app` serves. This branch deploys only to a
Vercel preview URL.

## Status

The theme is vendored unmodified, with its original motion intact: the WebGL
cylinder carousel, Lenis smooth scroll, scroll-driven reveals and the shader
footer. Content is still the theme's demo content. Creative direction is being
developed separately; nothing here has been redesigned or repopulated yet.

Planned: a homepage carrying the professional identity, and two case studies —
**AuraPod AI** and **Crown Analysis** — each keeping its own visual identity on
its project page.

## Build

```bash
npm install
npm run dev      # local dev server
npm run build    # static output to dist/
```

Astro 7, static output, no UI framework runtime. Every interaction is a small
vanilla TypeScript module under `src/scripts/`.

Vercel builds this branch with the settings in `vercel.json`
(framework `astro`, output `dist/`), which override the project's dashboard
preset for this branch only.

## Layout

```
src/
  pages/            index.astro, projects/[slug].astro, 404, robots.txt
  layouts/          Base.astro — head, fonts, script entry
  components/       Topbar, Icon, ScrollFade/Ring/Words
    sections/       Hero, About, Awards, Principles, Ticker, Services,
                    Gallery, FAQ, Contact, Footer
  content/
    projects/       one Markdown file per case study
    site.json       name, role, nav, socials, section copy
  scripts/          entry.ts loads every behaviour module
    fx/             per-section motion
                    carousel.ts, orbit.ts, shader.ts, reveal.ts,
                    smooth-scroll.ts
  styles/global.css
public/assets/      imagery
legacy/             previous single-file site, kept for content reference;
                    excluded from the build
```

## Licensing

My own content and code: see `LICENSE`.
Vendored theme: MIT, see `THIRD-PARTY-LICENSES.md`.
