# Decisions

Approved decisions and their rationale. **Agents do not overrule these.** To
change one, propose it to Samantha and amend this file in the same commit as the
implementation.

Status: `approved` = Samantha has agreed · `proposed` = awaiting her decision.

---

### D-001 · Elias Vent Astro theme as the foundation — `approved`
Vendored unmodified (MIT, `THIRD-PARTY-LICENSES.md`). Its motion architecture is
mature, hand-written, dependency-light and already accessible. Rebuilding it
would cost weeks and lose quality. One line changed from upstream: `site` in
`astro.config.mjs`.

### D-002 · Homepage neutral, projects distinct — `approved`
Charcoal and Sora make the personal site a gallery, so AuraPod's warm editorial
system and Crown's dark technical system can each be fully themselves. Rationale:
an interdisciplinary identity reads as range, not inconsistency, when the frame
is neutral.

### D-003 · Two flagship projects, not five — `approved`
Two real projects with depth beat five padded entries. Smaller explorations stay
text-only until authentic assets exist. Recruiters discount obvious filler.

### D-004 · Positioning before the carousel, plus direct project links — `approved`
A recruiter skimming for 30 seconds must get positioning without waiting on a
scroll interaction, and must be able to skip it entirely.

### D-005 · No fake contact form — `approved`
The template's form simulated delivery without sending anything. Replaced with a
conditional direct-email link. A portfolio that fakes a working feature fails the
exact trust standard the work claims to care about. No contact details invented —
`email` in `site.json` is empty until Samantha supplies one.

### D-006 · V6 copied in unchanged as a static page — `approved`
`public/case-studies/aurapod-v6.html` is the approved AuraPod baseline, linked
from the project route. Integrating it into the Astro shared shell is deferred
(`A-3`) so the approved design is not put at risk by a refactor. Note: it is
publicly served at a guessable URL.

### D-007 · Crown cover is original decorative artwork — `approved`
Newly made abstract wave artwork, explicitly **not** EEG data and **not** a
product screenshot, with alt text that says so. Using real-looking data art
would misrepresent the research. Temporary until `AS-2`.

### D-008 · Identity art is temporary and is not a portrait — `approved`
`/assets/identity.webp` is neutral abstract art standing in for a portrait.
It must not be described as a likeness of Samantha.

### D-009 · Degree title explicitly marked unconfirmed — `approved`
`site.json` carries "(degree title to confirm)" rather than a guessed official
title. Visible provisional wording is safer than a confident wrong credential.
Resolved by `C-1`.

### D-010 · Production is isolated from the redesign — `approved`
`main` keeps serving `samanthalin.vercel.app` untouched; the redesign deploys to
preview only. No production merge without explicit approval, every time.

### D-011 · Internal docs live in the repository, outside the build — `approved`
`docs/` and root markdown sit beside the code, so agents read them in the same
checkout they edit — but Astro builds only `src/pages/` and copies only
`public/`, so they never deploy. Verified empirically 2026-12-08. Rationale: one
repository, one context, no duplicated codebase, no second checkout to keep in
sync.

### D-012 · Repository visibility — `approved` 2026-12-08
`samanthalin130/portfolio` becomes **private** and serves as the single
development repository. Rationale and trade-offs in `PRIVACY-VERIFICATION.md` §4.
**Approved but not yet applied** — the change requires a manual step in GitHub
settings (`PRIVACY-VERIFICATION.md` §4a); an agent session cannot write
repository settings. Tracked as `R-1` until applied.
