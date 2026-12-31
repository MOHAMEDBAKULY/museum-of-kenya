# Exemplar: snappier, sturdier exhibit info panel

- PR: https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/1
- Merge: `b8a0708` (commit `a40444e`)
- Surface: InfoPanel
- Mode this teaches: Harden

## Decision worth repeating

Keep the exhibit panel, but make opening it feel immediate, keep reading possible when a photo fails, and keep long titles inside the glass shell.

## Why

The visitor's job is to read the exhibit while still standing in the room. A 700ms entrance delayed that job. A broken image that collapsed the figure hid the caption and credit. A long title that overflowed hid Close.

## What shipped

- Entrance uses transform and opacity only, about 240ms, instead of `transition-all` at 700ms.
- `prefers-reduced-motion`: opacity change only; no slide.
- Close, Previous, and Next get press scale and `focus-visible` bone outline.
- Header column uses `min-w-0`; title, kicker, and eyebrow wrap.
- Failed photo: image unmounts, 4/3 `ink-2` placeholder stays, caption and credit stay.
- Images use `loading="lazy"` and `decoding="async"`.

## Repeat

When hardening a reading overlay: shorten motion, honor reduced motion, keep the caption if media fails, and wrap the title before shrinking type.

## Do not copy blindly

This PR did not add a focus trap or change panel placement. Those remain separate decisions.

## Known leftover

HUD and chip-bar controls still lack the same focus-visible treatment. See `coverage-gaps.md`.
