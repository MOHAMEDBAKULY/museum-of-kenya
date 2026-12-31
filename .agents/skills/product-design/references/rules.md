# Rules

Stable IDs for guidance that is already evidenced in this repo. Judgment stays here. A lint rule is appropriate only when code can detect the failure, false positives are unlikely, and the fix is concrete.

This project lints with **oxlint** (`.oxlintrc.json`). No product-design lint rules are enabled yet.

## How to choose lint vs guidance

- Needs product or museum context → agent guidance.
- Code cannot identify the failure without rendering → agent guidance.
- Likely false positives → agent guidance.
- New standard or policy → owner decision, then decision-log.
- Objective + low false-positive + concrete fix → lint candidate.

## Accepted-as-observed rules

These describe shipped behavior. They become owner-accepted standards only after approval and a decision-log entry. Until then, treat them as the current product contract agents should not casually break.

### rule/cite-exhibit-source

Source: `copy.md`; `src/ui/InfoPanel.tsx`; `src/data/rooms.ts`

Rule: Every exhibit panel shows `Source: {label}` linking to the exhibit source URL.

### rule/label-illustrative-images

Source: `copy.md`; `src/data/sources.ts`

Rule: Generated panel images use `ILLUSTRATIVE_CREDIT` and must not be captioned as NMK photographs.

### rule/keep-canonical-room-names

Source: `glossary.md`; `src/data/rooms.ts`

Rule: Visitor UI uses `ROOMS[].name` and the numerals in `TOUR_ORDER`.

### rule/effects-opt-in

Source: `src/store.ts`; `README.md`

Rule: Bloom and ambient occlusion stay off unless the visitor enables Effects or `?hq`, and never on the mobile path.

### rule/reduced-motion-ui

Source: `src/index.css`; merged PRs #1–#4

Rule: UI animation that moves or pulses must stop or reduce under `prefers-reduced-motion`.

### rule/fallback-still-lets-you-browse

Source: `src/ui/ErrorBoundary.tsx`

Rule: If 3D cannot run, the visitor can still reload, open museums.or.ke, and read the room list.

### rule/map-tabs-reachable

Source: PR #2; `src/ui/MapHub.tsx`

Rule: Galleries and Plan a visit remain reachable on narrow screens; Close must not push the tabs off-canvas.

### rule/svg-targets-keyboard

Source: PRs #3 and #4; `Minimap.tsx`; `MuseumPlan.tsx`

Rule: Minimap doors/exhibits and MuseumPlan rooms that act as buttons are keyboard reachable, named, and show focus.

### rule/info-panel-photo-fallback

Source: PR #1; `src/ui/InfoPanel.tsx`

Rule: A failed exhibit photo hides the image and keeps the aspect placeholder, caption, and credit.

### rule/hud-shortcuts-guard

Source: PR #2; `src/ui/HUD.tsx`

Rule: Tour shortcuts ignore modifier keys, key repeat, and typing in fields.

## Lint candidates (not added)

These look objective, but this PR does not add them. oxlint has no project custom-rule slot today, and some checks need JSX nuance.

| Candidate | Why it might lint | Why it is not added yet |
| --- | --- | --- |
| Icon-only `button` without accessible name | Can scan JSX | HUD `?` already has `aria-label`; false positives on buttons with visible text |
| `img` missing `alt` | oxlint/jsx-a11y style check | Map covers use `alt=""` on purpose; a blanket rule would misfire |
| CSS animation without reduced-motion counterpart | Could scan class names | 3D `useFrame` motion would be missed; incomplete without rendering |
| Raw hex outside the token list | Could scan source | MuseumPlan, Minimap, and 3D materials use hex by necessity |

Owner decision: whether to add jsx-a11y (or equivalent) to oxlint, and which of the above to encode.

## Copy rule format

```
rule/cite-exhibit-source
Source: copy.md; InfoPanel.tsx
Rule: Exhibit panels name and link the source.
```
