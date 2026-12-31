# Exemplar: Intro motion, Fallback resilience, Minimap keyboard

- PR: https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/3
- Merge: `c9b0f72` (commit `2e16d64`)
- Surfaces: Intro, Fallback, Minimap
- Mode this teaches: Harden

## Decision worth repeating

The first screen should invite the walk quickly, still work on a short phone, and leave a recovery path when 3D fails. Room-plan marks that act as buttons must work from the keyboard.

## Why

Intro is the product's front door. A slow rise made the museum feel stuck. A non-scrolling overlay clipped Hours and CTAs on short viewports. Pointer-only minimap doors and exhibits blocked keyboard visitors from the same jumps the mouse can make.

## What shipped

- `.rise` is 260ms with short staggers; reduced motion still disables it.
- Intro CTAs are `type="button"` with press and focus-visible feedback.
- Intro overlay scrolls on short viewports; empty areas stay pass-through for the 3D forecourt.
- Fallback actions wrap, show focus and press, and break long error details.
- Fallback covers keep an `ink-2` placeholder if the image fails.
- Minimap doors and exhibits: `role="button"`, `tabIndex={0}`, Enter/Space, `aria-label`, visible focus stroke, `<title>`.

## Repeat

Harden the entry and the failure path together. If a map mark changes room or opens an exhibit, give it a name and a keyboard path.

## Do not copy blindly

Fallback still does not start the 3D tour from a room card. That is current behavior, not a requirement to add deep links from Fallback.
