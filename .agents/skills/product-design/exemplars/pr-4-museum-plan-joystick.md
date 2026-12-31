# Exemplar: MuseumPlan keyboard focus and Joystick release

- PR: https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/4
- Merge: `2561ea5` (commit `7d0b13c`)
- Surfaces: MuseumPlan, Joystick
- Mode this teaches: Harden

## Decision worth repeating

The schematic plan is a room chooser, so each room must be reachable and visibly focused from the keyboard. The thumbstick must release cleanly when the pointer is lost, or the visitor keeps walking.

## Why

MuseumPlan is how large-screen visitors jump rooms. Mouse-only `<g>` clicks left keyboard users without that chooser. A stuck joystick is a walk failure, not a cosmetic bug.

## What shipped

- Plan rooms: `tabIndex={0}`, Enter/Space, `aria-label={`Go to ${r.name}`}`, `aria-current="location"` on the current room, `<title>` with the full name.
- Focus and blur reuse the hover preview.
- Focus-visible stroke on the room rect.
- Fill/stroke transitions 160ms; reduced motion disables them.
- Joystick knob returns to center in 160ms on release only; no transition while dragging.
- Pointer capture on `currentTarget`; reset on up, cancel, and lost capture.
- Reduced motion disables return and scale transitions.

## Repeat

If an SVG region is a control, make it a named keyboard button with a visible focus ring. If a pointer control moves the visitor, handle lost capture.

## Do not copy blindly

The plan remains schematic and hidden below `lg`. This PR did not make it a surveyed map or a small-screen layout.
