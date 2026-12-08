# Asset inventory

Everything in `public/assets/` is **publicly served**. Treat this folder as
published.

## Available — AuraPod

| File | Size | Source | Use |
|---|---|---|---|
| `aurapod-cover.webp` | 43 KB | Samantha's thesis presentation | Project cover, hero, ring |
| `aurapod-landscape.webp` | 130 KB | Thesis presentation | Editorial / wide placement |
| `aurapod-ui-1…8.webp` | 66–120 KB each | Samantha's own screen captures | Interface showcase, services |

Original work by Samantha. Cleared for use.

## Available — Crown Analysis

| File | Size | Source | Use |
|---|---|---|---|
| `crown-editorial.webp` | 43 KB | Original abstract artwork, newly made | Cover **and** showcase **and** hero |

⚠️ One placeholder is doing three jobs. It is decorative artwork, **not** EEG
data and **not** a product screenshot — alt text says so and must keep saying
so (`D-007`). Replacement is `AS-2`.

## Available — supporting

| File | Size | Notes |
|---|---|---|
| `identity.webp` | 11 KB | Temporary neutral abstract art, **not a portrait** (`D-008`) |
| `principle-1…4.webp` | ~12 KB each | Decorative abstract lines, four principles |
| `og.jpg` | 76 KB | Open Graph preview image |
| `favicon.svg` | — | In `public/`, not `public/assets/` |

## Missing

| Asset | Blocks | Task |
|---|---|---|
| Real Crown Analysis screenshots / covers | Crown page credibility | `AS-2` |
| Portrait, or decision to ship without one | About section | `AS-1` |
| Creative exploration imagery | Explorations stays text-only | `H-2` |
| Resume PDF | Recruiter download path | `C-4` |
| Gallery imagery | Orbit gallery unmounted, `gallery.images` empty | `H-1` |

## Licensing

- **Samantha's own work** — AuraPod imagery, Crown artwork, identity and
  principle art. All rights reserved; see `LICENSE`.
- **Vendored theme** — Elias Vent by Alex Prokhorov, MIT. Attribution retained
  in `THIRD-PARTY-LICENSES.md`. Keep it.
- **Fonts** — Sora via `@fontsource/sora`, self-hosted, open licence.
- **Third-party imagery** — none currently in use. Any addition needs confirmed
  permission recorded in this file *before* it is committed.

## Rules

- Original or confirmed-licensed only. No stock placeholder that could read as
  real product or real data.
- Alt text describes what the image **is**, not what it suggests. Decorative art
  says it is decorative.
- WebP, sized for its largest rendered dimension. Nothing above ~150 KB without
  a reason.
- Never commit an asset containing identifiable participant or patient material.
