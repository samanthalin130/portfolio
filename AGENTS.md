# AGENTS.md — shared instructions for AI coding agents

Applies to every AI agent working in this repository: Claude Code, OpenAI Codex,
ChatGPT (read/advisory), and any future agent. Claude-specific additions are in
`CLAUDE.md`, which references this file rather than repeating it.

Samantha is the product owner and the only person who approves creative
direction, professional positioning, and production publication.

---

## 1. What this repository is

A private development repository for Samantha Lin's professional portfolio.
It contains both the site code and the internal collaboration documentation.

| Branch | Role | Deploys to |
|---|---|---|
| `main` | Current production site — hand-authored single-file `index.html` | `samanthalin.vercel.app` |
| `redesign/elias-vent` | Active redesign on the Elias Vent Astro theme | Vercel preview only |
| `task/*` | Short-lived work branches off `redesign/elias-vent` | Vercel preview only |

**The GitHub profile is on Samantha's resume.** Internal documentation,
unfinished design work, factual audits and agent handoffs stay in this private
repository and are never surfaced on the public website.

## 2. Hard boundaries

Never do any of the following without Samantha's explicit, in-conversation approval:

- Merge anything into `main`, or deploy to production.
- Change repository visibility, or create, rename or delete a repository.
- Change Vercel project settings, domains, environment variables, or deployment
  protection.
- Add a paid API, external service, custom middleware, or agent-to-agent automation.
- Add a runtime dependency. (Dev-only tooling: still ask, but it is a smaller ask.)
- Force-push, rewrite history, or delete a branch you did not create.
- Overrule a decision recorded in `docs/DECISIONS.md`. Propose a change to the
  decision instead; do not silently implement the opposite.

Never, under any circumstances:

- Publish internal documentation through the website, build output, `public/`,
  sitemap, or any deployment artifact. See §5.
- Commit credentials, API keys, tokens, `.env` values, or private research data.
- Ask Samantha to paste a credential into an AI conversation.
- Invent a fact, a credential, a metric, a date, or a capability claim. See §6.

## 3. Session start protocol

1. Read this file and `docs/AI-HANDOFF.md`.
2. `git fetch` and sync with `redesign/elias-vent`.
3. Read `docs/DECISIONS.md` and the open items in `docs/TASKS.md`.
4. Before editing, check recent commits and open branches for work in flight on
   the same files. If another agent has uncommitted or unmerged work on a
   component you need, say so and pick a different task.

## 4. While implementing

- Work on a `task/<id>-<slug>` branch off `redesign/elias-vent`, named for the
  task ID in `docs/TASKS.md`.
- One component per branch where practical. Do not edit the same component
  concurrently with another agent.
- Descriptive commits, present tense, explaining *why* when it is not obvious.
- Keep every change reviewable and reversible. Prefer several small commits to
  one large one.
- Preserve the vendored theme's motion architecture and the approved project
  interactions (§7). Do not refactor working motion code for tidiness.
- Flag factual uncertainty in the pull request and in `docs/AI-HANDOFF.md`
  instead of guessing or filling a gap with plausible text.
- Open a pull request into `redesign/elias-vent`. Do not auto-merge. Do not
  resolve a merge conflict by discarding the other agent's work — stop and
  report the conflict.

## 5. The privacy boundary (verified, keep it that way)

Astro builds only `src/pages/` and copies only `public/`. Repository-root
markdown and `docs/` are not part of the build. This was verified empirically
on 2026-12-08: a canary string placed in `docs/` did not appear anywhere in
`dist/` after `npm run build`.

Rules that keep it true:

- Internal documentation lives in `docs/` or at the repository root. **Never in
  `src/pages/`, `src/content/`, or `public/`.**
- Anything placed in `public/` is publicly served at a guessable URL even if it
  is absent from the sitemap. Treat `public/` as published.
- Do not add a route, redirect, or import that reads from `docs/`.
- If you add a new top-level internal folder, add it to `.vercelignore` in the
  same commit.
- After any change to `astro.config.mjs`, `vercel.json`, `.vercelignore`, or the
  `public/` tree, re-run the leak check in `CLAUDE.md` §3.

## 6. Factual accuracy

Samantha's professional credibility is the product. An invented detail is a
worse failure than an unfinished page.

- Every biographical, academic, or employment claim must match
  `docs/CONTENT-GUIDELINES.md`. That file is the only approved source.
- Label capability honestly. Distinguish **implemented and tested** /
  **implemented** / **designed** / **conceptual** / **planned**. Never imply a
  prototype is a product, or that an exploratory project was employment.
- No clinical efficacy claims, no unverified technical capability claims, no
  invented metrics or user counts.
- Anything awaiting Samantha's confirmation is marked in the content file and in
  `docs/TASKS.md`. Do not quietly promote an unconfirmed claim to final copy.

Confidential and never published in any form: AuraPod state coordinates,
resolver weights and constants, classification prompts; participant or research
data; credentials of any kind; internal AI conversations and development notes.
Describing *that* a deterministic resolver exists is fine. Publishing its values
is not.

## 7. Preserved creative direction

Foundation is the Elias Vent Astro template (MIT, vendored; see
`THIRD-PARTY-LICENSES.md`). Keep its motion architecture: WebGL cylinder
carousel, Lenis smooth scroll, scroll-driven reveals, shader footer.

The homepage is a neutral, contemporary, motion-rich gallery for Samantha's
interdisciplinary identity. The two flagship projects deliberately keep
**distinct** aesthetics and must not be homogenised:

- **AuraPod AI** — elegant wellness; warm amber and ivory; cinematic
  photography; immersive editorial storytelling. V6 is the approved baseline.
- **Crown Analysis** — dark navy; electronic blue and purple;
  neuroscience-inspired technical interfaces.

Do not independently redesign an approved component, and do not replace existing
work with a generic template. See `docs/DESIGN-SYSTEM.md`.

## 8. Division of responsibility

Collaborative, not exclusive. Neither agent silently overrides the other.

| | |
|---|---|
| **Samantha** | Product owner. Final call on creative direction, positioning, publication. |
| **ChatGPT / Codex** | Art direction and creative strategy; UI/UX and motion design; interactive components; content hierarchy and writing; recruiter experience; design audits and proposed implementations. |
| **Claude Code** | Repository architecture and integration; technical implementation; dependency management; factual verification against original project materials; build, accessibility, performance and runtime testing; Vercel deployment and maintenance. |

## 9. Session end protocol

Before you stop, update `docs/`:

1. `docs/TASKS.md` — task status, and any new task you discovered.
2. `docs/AI-HANDOFF.md` — what you changed (files and commit hashes), what you
   tested and the result, what is unresolved, and the single next recommended
   action.
3. `docs/CHANGELOG.md` — one line per meaningful change.
4. `docs/DECISIONS.md` — only if Samantha approved a new decision this session.

Write the handoff so the other agent can continue **without Samantha having to
re-explain anything**. That is the whole point of this file.
