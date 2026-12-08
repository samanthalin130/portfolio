# Samantha portfolio / homepage draft 01

Based on the provided Elias Vent source export. The original MIT attribution is retained. This is a working-source draft, **not a verified Astro build**.

## Design decisions
- Neutral charcoal and original Sora typography make the personal site a gallery for different project identities.
- Personal positioning appears before the original two-slide WebGL carousel. Direct project links allow visitors to skip the scroll interaction.
- Two flagship projects, rather than five padded entries. Three smaller explorations are text-only until authentic assets are supplied.
- Original Elias shader carousel, Lenis scrolling, reveal, principles flip, footer shader and capability switcher source retained. Education uses simple rows; the orbit gallery is not mounted in this draft.
- AuraPod cover and interface assets come from Samantha's presentation and uploaded screen captures. Crown cover is newly made abstract decorative artwork, explicitly not EEG data or a product screenshot. Neutral identity art is temporary, not a portrait.
- Existing V6 HTML is copied unchanged into `public/case-studies/aurapod-v6.html`; project route links to it. Shared-shell integration remains a later task. Crown links to existing published project.
- No fake contact form. The template's contact form falsely simulated delivery, so it was replaced by a conditional direct-email link. No contact details invented.

## Implementation instructions for Claude Code
1. Unpack into a temporary directory; inspect the diff against the redesign branch. Keep original repository LICENSE and git history. Replace only reviewed files, including removal of demo Markdown and demo asset files. Preserve the preview branch, no production merge.
2. Run `npm ci` and `npm run build` under the branch's supported Node version. Verify both project routes and the V6 static link. Check carousel with two items (including WebGL fallback), mobile menu, keyboard navigation, reduced motion, and scroll behavior. Check long project titles and all image crops. Repair only build/runtime issues; no unsolicited design changes.
3. Deploy to the existing protected Vercel preview branch after user approves. Do not disable authentication. Do not publish to production.

## Missing / confirm before publication
- Actual Crown screenshots/covers, personal portrait, creative exploration imagery and permissions for any reused third-party imagery.
- Official master's degree wording; current text follows Samantha's proposed title and is explicitly marked for confirmation.
- Approved contact email, LinkedIn URL, resume PDF.
- Final repository/academic verification of AuraPod claims; the V6 preview is not a finalized case study.
- Browser and Astro build validation: local dependency install could not complete in the ChatGPT environment because package registry was unreachable and cache incomplete. No live preview was modified.
