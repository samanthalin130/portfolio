# Changelog

Meaningful changes, newest first. One line each. Not a commit log — commits are
in git.

## 2026-12-08
- Established shared agent documentation: `AGENTS.md`, `CLAUDE.md`, and the
  `docs/` source of truth (context, design system, content guidelines,
  decisions, tasks, handoff, changelog, asset inventory, agent connection
  instructions, privacy verification).
- Verified `redesign/elias-vent` builds clean on Node 22 — 4 pages, sitemap with
  3 URLs. Resolved ChatGPT's reported install failure as a sandbox registry
  limitation, not a branch defect.
- Verified no credentials in any tracked file, and no confidential AuraPod
  coordinates, resolver constants or classification prompts in either
  publicly-served case-study HTML file.
- Proved `docs/` and root markdown cannot reach `dist/` (canary test).
- Recorded repository-visibility recommendation as `D-012`, pending approval.

## ~2026-12 (ChatGPT, exact date unrecorded)
- Homepage draft 01 on `redesign/elias-vent`: real positioning copy, education
  rows, two flagship project entries, AuraPod cover and interface imagery,
  original Crown placeholder artwork, neutral temporary identity art.
- Replaced the template's simulated contact form with a conditional direct-email
  link.
- Copied the approved AuraPod V6 page in unchanged as
  `public/case-studies/aurapod-v6.html`; linked from the project route.
- Removed the theme's demo Markdown and demo assets.

## 2026-08-23
- Licensed the repository all-rights-reserved; source published for portfolio
  review.

## Earlier
- Redesign branch created; Elias Vent Astro theme (MIT) vendored unmodified,
  with `site` pointed at `samanthalin.vercel.app`.
- Original hand-authored single-file portfolio on `main`, serving production.
