# Content guidelines

This file is the **only approved source** for biographical, academic and
employment claims. If a fact is not here, it is unverified — flag it, do not
ship it.

## Verified background

**Education**
- M.A. in Human-Computer Interaction and AI Design — Elisava, Barcelona, 2026.
  ⚠️ The exact official degree title is **unconfirmed** (task `C-1`). Current
  site copy carries "(degree title to confirm)" deliberately.
- B.A. Psychology, Sociology minor — UC Irvine. Magna Cum Laude, 3.87 GPA.
- Four associate degrees — City College of San Francisco: Psychology, Sociology,
  Anthropology, and Liberal Arts and Sciences (Social and Behavioral Sciences).

**Experience**
- Registered Behavior Technician work with children with autism — ACES ABA and
  McRory Pediatrics. Individualised behavioural interventions, longitudinal data
  collection, collaboration with supervising behaviour analysts.
- Residential detox support — Alta Mira Recovery Programs. Behavioural crisis
  de-escalation, safety observations, multidisciplinary care coordination.
- Independent research on consumer EEG and adaptive AI interfaces for GFT
  Digital Innovation Lab, since March 2026.

**Languages** — Cantonese (conversational), Spanish (conversational).

**Location** — currently Barcelona, returning to San Francisco. Whether to state
work authorisation on the site is Samantha's call (task `C-5`); do not add it
unprompted.

## Framing rules that matter

- **GFT Digital Innovation Lab is independent research.** Never "employment",
  "internship", "partnership", "role at", "worked at", or "collaboration with".
- **AuraPod is a thesis prototype**, not a product and not a clinical tool. No
  efficacy claims, no therapeutic claims, no implication of clinical validation.
- The clinical and behavioural history is a **design differentiator**, described
  in professional terms. It is not a personal narrative, and it never includes
  patient or client detail.
- "Solo-built" is accurate for AuraPod and worth saying. Do not inflate it
  further.

## Capability labelling

Every technical claim carries one of these, explicitly or by clear context:

| Label | Means |
|---|---|
| Implemented and tested | Built, with tests that run |
| Implemented | Built and working, not systematically tested |
| Designed | Designed in detail, not built |
| Conceptual | Explored, not designed through |
| Planned | Intended, not started |

Example of the distinction to preserve: AuraPod's classification, resolver,
sensory recipes, and breathing pacing are **implemented and tested** (160+
pytest tests). The learning loop is a **proof-of-mechanism scaffold** — not a
working adaptive system. Never let the second read as the first.

Verified AuraPod figures, safe to state: 10 regulatory states; 10 sensory
recipes; 160+ pytest tests; 104 verified peer-reviewed sources (APA 7); 40+
users at the Elisava graduate show; thesis submitted June 2026. Do not round
these up and do not invent neighbours to them.

## Writing style

- Plain, specific, confident. No hype adjectives, no "passionate about",
  no "leveraging", no em-dash-heavy agency voice.
- Lead with the decision and the reasoning. Showing judgement is the point of a
  case study; a feature list is not.
- First person on the homepage and in case studies. Past tense for completed
  work, present for ongoing.
- Short sentences do the heavy lifting. Cut any sentence that could be deleted
  without loss.
- Honest about limits. "The resolver's fit score is a pseudo-confidence, not a
  calibrated probability" is exactly the register that earns trust — keep that
  kind of line.

## Confidentiality — never published, in any form

- AuraPod state coordinates, resolver weights and tuning constants,
  classification prompts.
- API keys, credentials, environment variables, access tokens.
- Private research data, participant data, any identifiable person's data.
- Unverified technical capability or clinical efficacy claims.
- Internal AI conversations, development notes, factual audits, this `docs/`
  folder.

Describing the *architecture* is fine and encouraged — that a deterministic
weighted-Euclidean resolver maps a PAD estimate to the nearest configured state,
and that Dominance was down-weighted because it is harder to infer reliably from
language, is good case-study material. The **numbers** are not.

The existing V6 page already states "Conceptual illustration only. No private
coordinates or resolver constants are displayed." Keep that guarantee true.
