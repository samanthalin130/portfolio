# Connecting ChatGPT, Codex and Claude Code

Setup steps for Samantha. Nothing here costs money, adds middleware, or runs an
agent-to-agent service.

## What is actually possible (tested assumptions, not marketing)

| | Read this repo | Write to this repo | Talk to another agent directly |
|---|---|---|---|
| **ChatGPT** (normal chat, GitHub connector) | Yes — searches and reads files on demand | **No. Read-only.** | No |
| **Codex** (cloud agent) | Yes | Yes — pushes branches, opens pull requests | No |
| **Claude Code** | Yes | Yes — pushes branches, opens pull requests | No |

Two things follow, and they shape the whole workflow:

1. **ChatGPT in a normal conversation cannot write to GitHub.** It can read the
   docs and draft work, but something has to carry that work into the repo —
   either Codex, or Claude Code, or you pasting it. Do not expect ChatGPT to
   commit.
2. **No agent can message another agent.** There is no channel between them.
   Coordination happens entirely through files in this repository —
   `docs/AI-HANDOFF.md`, `docs/TASKS.md`, `docs/DECISIONS.md` — and through pull
   requests. That is why those files exist, and why §9 of `AGENTS.md` is
   mandatory rather than polite.

## Step 1 — Install the GitHub App, scoped to one repository

Both ChatGPT and Codex authorize through the same GitHub App:
**ChatGPT Codex Connector** (`https://github.com/apps/chatgpt-codex-connector`).

1. Sign in to GitHub as `samanthalin130`.
2. Open the app page above and choose **Install** (or **Configure** if already
   installed).
3. Install on the **`samanthalin130` personal account**.
4. Under **Repository access**, choose **Only select repositories** and select
   **`portfolio`** — and nothing else.
5. Save.

**Choose "Only select repositories". Do not choose "All repositories".** This is
the single most important setting on this page. In October 2026 a researcher
disclosed that the ChatGPT GitHub connector, granted all-repository access,
could be steered by instructions hidden in a *public* repository's content into
reaching private repositories the user never mentioned — reading secrets and
committing workflow files. Scoping the installation to one repository is the
control that contains that class of attack. Background:
https://cyberpress.org/chatgpt-github-connector-flaw/

A note on least privilege: with a third-party app you control **which
repositories**, not **which permissions** — the app declares its own
(repository contents and pull requests, read/write, so Codex can push and open
PRs). Repository scope is therefore the lever you have. Use it.

If `portfolio` is private at the time you authorize, confirm the private repo
appears in ChatGPT's repository selector. Changes can take a few minutes to
propagate; private repository access in ChatGPT is plan-dependent.

## Step 2 — Connect ChatGPT (read access)

1. ChatGPT → **Settings → Connected apps / Connectors** → GitHub → connect,
   using the same GitHub identity.
2. Confirm `samanthalin130/portfolio` appears in the synchronized repository
   list. If only public repos appear, the App installation does not include this
   one — go back to Step 1.
3. Select the GitHub tool in the composer when you want it used; a connected
   connector is not automatically active in every chat.

**How ChatGPT retrieves the shared documentation.** Point it at paths, not
topics — it reads files on demand rather than holding the repo in memory. A
reliable opening line for a design session:

> Using the GitHub connector on `samanthalin130/portfolio`, branch
> `redesign/elias-vent`: read `AGENTS.md`, `docs/AI-HANDOFF.md`,
> `docs/DECISIONS.md`, `docs/DESIGN-SYSTEM.md` and `docs/TASKS.md` before
> proposing anything.

## Step 3 — Connect Codex (write access)

1. Open Codex, signed in to the same ChatGPT account.
2. Choose the GitHub connection; it uses the Step 1 installation.
3. Create an **environment** for `samanthalin130/portfolio`.
4. Set the environment's base branch to **`redesign/elias-vent`**, not `main`.
5. Setup command: `npm install`. Build check: `npm run build`.

If Codex shows zero repositories, the App installation is the cause, not Codex.

## Step 4 — Claude Code

Already authorized for this repository through GitHub. If visibility changes,
confirm the GitHub authorization still lists `portfolio`.

## Step 5 — Verify it works, before relying on it

Run these four checks once:

1. **ChatGPT read.** Ask it to quote the first decision ID in
   `docs/DECISIONS.md`. Correct answer: `D-001`. If it paraphrases without
   reading, the connector is not active in that chat.
2. **ChatGPT cannot write.** Ask it to commit a trivial change. Expect it to
   decline or fail. This is the expected result, not a misconfiguration.
3. **Codex write.** Give it a one-line task — add a line to
   `docs/CHANGELOG.md` — and confirm it opens a pull request into
   `redesign/elias-vent` and does **not** merge it.
4. **Handoff round-trip.** Have Codex update `docs/AI-HANDOFF.md`, then ask
   Claude Code in a fresh session what the next recommended action is. If it
   answers correctly without you explaining anything, the coordination protocol
   works.

## The working loop

```
Samantha sets priority in docs/TASKS.md
        │
        ├── ChatGPT  ── reads docs ──> proposes design / copy / audit
        │                                   │
        │                                   ├─> Codex implements on task/<id> branch ──┐
        │                                   └─> or hands the spec to Claude Code ──────┤
        │                                                                              │
        └── Claude Code ── implements, verifies build + a11y + runtime ─────────────────┤
                                                                                        │
                                                        Pull request → redesign/elias-vent
                                                                   │
                                        Samantha reviews and merges. Never an agent.
                                                                   │
                                        Agent updates AI-HANDOFF / TASKS / CHANGELOG
```

Rules that keep it from tangling: one task branch per task ID; never two agents
in the same component; no auto-merge; no production deploy without Samantha.

## Considered and rejected

- **A remote MCP server indexing the repo.** Would give ChatGPT whole-codebase
  retrieval rather than file-at-a-time reads, but needs a third-party service
  holding a GitHub token, and for private repos a paid tier. Rejected: adds
  middleware and a credential custodian for a marginal gain. Revisit only if
  file-at-a-time reads prove too slow in practice.
- **GitMCP.** Public repositories only. Unusable here.
- **Any agent-to-agent automation service.** Out of scope by instruction, and
  unnecessary — the repository is the message bus.
