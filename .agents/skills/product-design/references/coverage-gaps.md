# Coverage gaps

Missing standards, unverified claims, and known product holes. Do not fill these by invention. Record an owner decision in `decision-log.md` before turning a gap into a rule.

## No Figma or component library

There is no Figma file, Geist package, or shared component API in this repo. Visual truth is `src/index.css` plus the `src/ui/` components. Do not invent a design-system package.

## Owner-unconfirmed standards

The references describe shipped behavior so agents can stay consistent. The repository owner has not yet approved them as permanent standards. Treat conflicts as open questions.

## Accessibility gaps observed in source

These are current-code observations, not approved redesigns:

- HUD Walk/Orbit, Effects, `?`, Map, chip buttons, and Help **Got it** do not use the shared `focus-visible:outline-bone` treatment used on Intro, InfoPanel, MapHub, and Fallback.
- Help overlay has no `role="dialog"`, no focus trap, and no Escape handler, even though Help copy says Esc closes panels.
- MapHub sets `role="dialog"` but not `aria-modal`, and does not trap focus.
- InfoPanel Previous/Next and exhibit dots are not fully named as a set; dots are decorative `span`s.
- Joystick is pointer-only (`role="application"`). Keyboard walk exists separately; there is no documented screen-reader path through the 3D scene.
- No skip link past the canvas.

## Motion gaps

- `prefers-reduced-motion` is handled for several UI animations and the Loader wait.
- Not observed in source: reduced-motion handling for Drift camera, walk bob, exhibit camera glides, room fade (`FADE_MS` 650), or the title card.
- Whether 3D camera motion should freeze, shorten, or stay cinematic under reduced motion is an owner decision.

## Responsive gaps

- MuseumPlan is hidden below `lg` (1024). Whether 768 should show the schematic plan is undecided.
- Plan a visit ticket table has four columns and no `overflow-x-auto` wrapper in `MapHub.tsx`. Behavior at 390 px is unverified in this skill write-up.
- HUD tagline, Effects, help, and Walk/Orbit group hide at small widths by design; the replacement affordances should be re-checked at 390 and 768 whenever HUD changes.
- Verification widths required by this skill (1440 / 1024 / 768 / 390) are not encoded in tests. The repo has no UI test suite.

## Content and photography gaps

From `README.md`, still true in data:

- No NMK photographs for Joy Adamson Gallery, Numismatic Exhibition, Asian African Heritage, Ahmed's Courtyard, or Botanic Gardens.
- No 3D scans of real exhibits; animals and Turkana Boy are cut-outs.
- Layouts are approximations; the plan is schematic.
- Great Apes is omitted on purpose.

Do not invent photographs, room connections presented as surveyed, or official wall text.

## Product gaps

- No localization beyond the Swahili museum name. UI language is English (`lang="en"`).
- No offline mode.
- No visitor accounts, saved progress, or ticketing checkout. Payment copy points to eCitizen.
- Deep-link `?at=` is documented in README; Intro does not mention deep links.
- Analytics (`@vercel/analytics`) is present; what visitor events are intended is undocumented.

## Process gaps

- No copy eval fixtures or before/after product-design evals (Vercel's article describes these; this repo does not have them).
- No weekly evidence-intake from Slack/Figma; those sources are not connected here.
- Exemplars cover merged UI polish PRs #1–#4. The original tour commits are product history, not yet written up as exemplars.

## Open questions for the owner

1. Should the observed rules in `rules.md` be accepted as standards?
2. Should reduced-motion also quiet camera glides, walk bob, and room fades?
3. Should HUD controls get the same focus-visible treatment as Intro and InfoPanel?
4. Should Help and MapHub become modal dialogs with Escape and focus trap?
5. Should the ticket table scroll horizontally on narrow screens?
6. Should MuseumPlan appear at 768 px?
7. Should oxlint gain accessibility rules, given the candidates in `rules.md`?
