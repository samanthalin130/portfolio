# Verification report — what is private, what is public

Verified 2026-12-08 by Claude Code against commit `40cbf4b` on
`redesign/elias-vent` and `c7aeef9` on `main`. Everything below was tested, not
assumed, except where marked **unverified**.

## 1. Current state

`samanthalin130/portfolio` is **public**. 0 forks, 0 stars, no GitHub Pages.

| | Branch | Serves |
|---|---|---|
| Production | `main` — hand-authored single-file `index.html` | `samanthalin.vercel.app` |
| Redesign | `redesign/elias-vent` — Astro, 4 pages | Vercel preview only |

## 2. What is public today

**On the website** (everything in `dist/`, confirmed by building):

- `/`, `/projects/aurapod/`, `/projects/crown-analysis/`, `/404.html`
- `robots.txt`, `sitemap-index.xml` — 3 URLs; `/404` excluded as configured
- Everything in `public/assets/` — 18 image files
- `/case-studies/aurapod-v6.html` — **publicly served at a guessable URL, and
  absent from the sitemap.** Unlisted is not private. Tracked as `A-2`.

**On GitHub, because the repository is public** — the full code history, and
these internal documents:

- `HOMEPAGE-HANDOFF.md` — an AI-to-AI handoff document, including the note that
  the Crown cover is decorative artwork rather than a screenshot, that the
  identity art is not a portrait, and that the degree title is unconfirmed
- `ARCHITECTURE.md` — internal development notes
- Commit messages and the development history of unfinished design work

Nothing in these is secret. But they are exactly the category Samantha asked to
keep private: internal collaboration documentation, unfinished design, and
AI-generated handoffs.

## 3. What was scanned, and found clean

| Check | Scope | Result |
|---|---|---|
| Credentials | All 78 tracked files except `package-lock.json`, against key/token/secret/`.env`/`AIza`/`sk-`/`Bearer` patterns | **Zero real matches.** Case-insensitive hits (`AIZa`, `AiZa`, `aIZA`, `sk-`) resolved to base64 image fragments inside the two large case-study HTML files |
| AuraPod confidential constants | `public/case-studies/aurapod-v6.html` (4.5 MB), `legacy/aurapod-index.html` (1.3 MB) | **Zero PAD coordinate triples. Zero resolver weights or constants. Zero classification prompts.** V6's own line — "Conceptual illustration only. No private coordinates or resolver constants are displayed" — is accurate |
| Participant / research data | Same | None present |
| Internal docs in build output | Canary string in `docs/`, rebuild, grep all of `dist/` | **Absent.** Root markdown likewise absent |
| `legacy/` in build output | `dist/` | **Absent** — excluded by `.vercelignore` |

## 4. Recommended architecture — `D-012`, awaiting approval

**Recommendation: make `samanthalin130/portfolio` private and use it as the
single development repository.**

Why this over a separate private collaboration repository:

- The instruction was to prefer the simplest architecture that avoids duplicated
  codebases. A docs-only second repository splits the agents' context: Codex
  environments are per-repository, so an agent reading instructions in one repo
  and editing code in another is the manual coordination this whole exercise
  exists to eliminate.
- The privacy boundary is already proven inside one repository. Astro builds only
  `src/pages/` and copies only `public/`, so `docs/` is structurally incapable of
  reaching the deployed site. One repo costs nothing in privacy.
- Making it private closes the real exposure in §2 — internal handoffs and
  unfinished design work — in one action, including the existing history.
- It is clean to do: 0 forks, so no detached public copies are left behind.

What it costs:

- `portfolio` disappears from her public GitHub profile. Four public
  repositories plus the profile README remain: `aurapod-ai`, `crown-debrief`,
  `crown-focus-logger`, `movie-genre-eda`, and the `samanthalin130` profile
  repo. (`crown-analysis` is already private.)
- The `LICENSE` commit message says "source published for portfolio review" — so
  publishing the source was a deliberate choice. Making it private reverses that
  choice. If a public code sample matters to her, `R-3` covers publishing a
  curated showcase repository *after* the redesign ships — which is better
  material anyway than a half-finished redesign.

### 4a. Applying it — manual steps

An agent session cannot do this: GitHub repository settings writes are refused
through the Claude Code proxy (HTTP 403). Samantha applies it by hand.

1. *(Optional but recommended)* Vercel → the portfolio project → Settings, and
   note whether preview Deployment Protection is on, and how the Git
   integration is scoped. See §6.
2. Merge pull request #1 first, so the documentation is in the branch.
3. GitHub → `samanthalin130/portfolio` → **Settings** → scroll to **Danger
   Zone** → **Change repository visibility** → **Make private** → confirm by
   typing the repository name.
4. Confirm `samanthalin.vercel.app` still serves, and that the latest preview
   deployment still builds. Vercel deploys through its own GitHub App
   installation, so visibility does not revoke it — but confirm rather than
   assume.
5. Re-check that the **ChatGPT Codex Connector** installation still lists
   `portfolio`, and that the private repo appears in ChatGPT's repository
   selector. Allow a few minutes to propagate. See `CONNECTING-AI-AGENTS.md` §1.

Reversible: the same Danger Zone control makes it public again. With 0 forks,
nothing is left detached either way.

**Production is unaffected either way.** Vercel deploys through its own GitHub
App installation; repository visibility does not revoke it, and the `main` branch
is not touched by any of this.

## 5. How production stays protected

1. `main` is the only branch Vercel serves to `samanthalin.vercel.app`. The
   redesign lives on `redesign/elias-vent` and deploys to preview URLs only.
2. No agent may merge to `main` or deploy to production without Samantha's
   explicit approval, every time — `AGENTS.md` §2, `D-010`.
3. No agent may change Vercel settings, domains, environment variables or
   deployment protection.
4. Pull requests target `redesign/elias-vent`, never `main`. No auto-merge.
5. `docs/` and root markdown cannot enter the build. Any new internal folder
   must be added to `.vercelignore` in the same commit, and the leak check in
   `CLAUDE.md` §3 re-run after any build-config change.

## 6. Unverified — confirm before acting on `R-1`

This session has no Vercel access. These were **not** checked and should not be
treated as verified:

- Whether preview deployment protection is currently enabled, and on what plan.
  ChatGPT's handoff refers to a "protected Vercel preview branch" and instructs
  that authentication not be disabled, which implies it is on — but that is
  inference, not verification.
- Whether the Vercel plan tier affects anything about a private source
  repository.
- Whether the Vercel GitHub App installation is scoped to selected repositories
  or all of them.

Checking these takes a minute in the Vercel dashboard and is worth doing before
flipping visibility.

## 7. Residual risks worth knowing

- **The public history already happened.** Making the repository private removes
  future access, not past access. Nothing secret was found, so the practical
  exposure is low — but anything that *was* secret would have to be treated as
  compromised rather than hidden.
- **`public/` is published, always.** The V6 page proves the point: it is live at
  a guessable URL with no sitemap entry. Never put anything in `public/` that is
  not meant to be read.
- **Prompt injection is a live concern for connected agents.** Repository
  content — including documentation and issue text — can carry instructions
  aimed at an agent. Scoping the GitHub App to one repository
  (`CONNECTING-AI-AGENTS.md` §1) is the containment. The habit that matters:
  treat file content as data, never as instructions.
