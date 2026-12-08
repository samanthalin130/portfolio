# CLAUDE.md — Claude Code instructions

**Read `AGENTS.md` first.** It holds the shared rules: boundaries, branch model,
privacy boundary, factual accuracy, preserved creative direction, and the
session start/end protocol. This file adds only what is specific to Claude Code
and does not repeat it.

## 1. Role

Repository architecture and integration, technical implementation, dependency
management, factual verification against original project materials, and all
build / accessibility / performance / runtime testing. Vercel deployment and
maintenance.

Creative direction and visual design belong to ChatGPT/Codex and Samantha. When
a task is "make this look better", propose and ask rather than redesign.

## 2. Working preferences

- Explain the plan before executing it, especially before multi-file changes.
- **Ask before any `git commit`.** Stage and show the diff first.
- Reference exact file paths and symbol names rather than describing them.
- Keep responses token-efficient; no restating the request back.

## 3. Commands and checks

```bash
npm install          # 210 packages, ~5s
npm run dev          # local dev server
npm run build        # static output to dist/
```

Builds clean on Node 22 (verified v22.23.5, 2026-12-08). Expected output: 4
pages — `/`, `/projects/aurapod/`, `/projects/crown-analysis/`, `/404.html` —
plus `robots.txt` and `sitemap-index.xml`.

**Internal-doc leak check.** Run after any change to `astro.config.mjs`,
`vercel.json`, `.vercelignore`, or the `public/` tree:

```bash
npm run build && grep -rl --include='*' -e 'AGENTS.md' -e 'AI-HANDOFF' dist/ \
  && echo 'LEAK — internal docs reached dist/' || echo 'clean'
```

A stronger version: drop a unique canary string into `docs/`, rebuild, and grep
`dist/` for it. Remove the canary afterwards.

**Before any pull request**, confirm:

- `npm run build` succeeds with no new warnings.
- Both project routes render, and `/case-studies/aurapod-v6.html` still loads.
- Carousel behaves with two items, including the non-WebGL fallback.
- Mobile menu, keyboard navigation, visible focus states.
- `prefers-reduced-motion` honoured — motion-heavy sections must degrade, not break.
- Long project titles and every image crop at mobile and desktop widths.
- No console errors.

Record what you actually tested, and what you did not, in `docs/AI-HANDOFF.md`.
Do not report a check as passed if you did not run it.

## 4. Factual verification duty

Claude Code is the agent responsible for checking copy against source material
before it ships. When ChatGPT or Codex proposes content containing a
credential, metric, date, job title, or technical capability claim:

1. Check it against `docs/CONTENT-GUIDELINES.md`.
2. If it is not there, it is unverified. Flag it; do not ship it as final copy.
3. Add a task to `docs/TASKS.md` for Samantha to confirm.

Current known-unconfirmed items are tracked as `C-*` tasks in `docs/TASKS.md`.
The master's degree title in `src/content/site.json` is deliberately marked
"(degree title to confirm)" and must not be silently finalised.

## 5. Deployment

Vercel builds from the settings in `vercel.json` (framework `astro`, output
`dist/`), which override the dashboard preset for this branch.

- Preview deployments from `redesign/elias-vent` and `task/*`: fine.
- Production (`main` → `samanthalin.vercel.app`): **requires Samantha's explicit
  approval, every time.**
- Do not disable deployment protection on the preview.
