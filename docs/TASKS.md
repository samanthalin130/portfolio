# Tasks

Owner: `SL` Samantha · `CC` Claude Code · `GPT` ChatGPT/Codex
Status: `blocked` · `todo` · `doing` · `review` · `done`
Priority: `P0` publication-blocking · `P1` next · `P2` after that

---

## P0 — blocks publication

| ID | Task | Owner | Dep | Status |
|---|---|---|---|---|
| `R-1` | Apply the approved visibility change — make the repo private (`D-012`, steps in `PRIVACY-VERIFICATION.md` §4a). Decision made; manual GitHub step outstanding | SL | — | **blocked on SL** |
| `C-1` | Confirm official M.A. degree title; replace "(degree title to confirm)" in `src/content/site.json` | SL → CC | — | **blocked on SL** |
| `C-2` | Supply contact email → `site.json` `email` (currently empty, so no contact path exists) | SL → CC | — | **blocked on SL** |
| `C-3` | Supply LinkedIn URL and any other socials → `site.json` `socials` (currently `[]`) | SL → CC | — | **blocked on SL** |
| `C-4` | Supply resume PDF, decide whether it is linked publicly | SL | — | **blocked on SL** |
| `AS-2` | Real Crown Analysis screenshots — cover, showcase, hero are all one placeholder today | SL → GPT | — | **blocked on SL** |
| `T-1` | Full pre-publication QA pass: both routes, V6 link, carousel two-item + non-WebGL fallback, mobile menu, keyboard nav, reduced motion, long titles, image crops, console clean | CC | C-1..C-4 | todo |

## P1 — next

| ID | Task | Owner | Dep | Status |
|---|---|---|---|---|
| `C-5` | Decide whether to state US work authorisation on the site | SL | — | todo |
| `AS-1` | Portrait, or an approved decision to ship without one (`D-008`) | SL | — | todo |
| `H-1` | Decide whether to mount the orbit gallery; `gallery.images` is empty and the section is unmounted | GPT → SL | AS-1 | todo |
| `H-2` | Explorations section: three text-only entries pending authentic assets | GPT | — | todo |
| `CR-1` | Crown project page content pass once real imagery exists | GPT | AS-2 | blocked |
| `A-1` | AuraPod project-route copy pass against `CONTENT-GUIDELINES.md` capability labels | GPT → CC | — | todo |
| `T-2` | Lighthouse / performance baseline on the preview; record numbers in handoff | CC | — | todo |
| `T-3` | Accessibility audit beyond the PR checklist — contrast sweep, screen-reader pass on both routes | CC | — | todo |

## P2 — after

| ID | Task | Owner | Dep | Status |
|---|---|---|---|---|
| `A-3` | Integrate V6 into the Astro shared shell without changing the visual result (`D-006`) | CC + GPT | T-1 | todo |
| `A-2` | Decide whether the V6 static page should stay at a guessable public URL or move behind the project route | SL + CC | — | todo |
| `R-2` | Decide whether `legacy/` stays in the repository long-term | SL | — | todo |
| `R-3` | Once the redesign ships: decide whether to publish a curated public code showcase repo | SL | R-1 | todo |
| `H-3` | Replace template-derived FAQ/Services copy that still reads generic | GPT | — | todo |

## Done

| ID | Task | Owner | Done |
|---|---|---|---|
| `R-0` | Verify the redesign branch builds; ChatGPT could not (no registry access in its sandbox) | CC | 2026-12-08 |
| `R-4` | Verify no credentials or confidential constants in tracked files or public case studies | CC | 2026-12-08 |
| `R-5` | Verify `docs/` cannot reach `dist/` (canary test) | CC | 2026-12-08 |
| `R-6` | Establish `AGENTS.md`, `CLAUDE.md` and the `docs/` source of truth | CC | 2026-12-08 |
