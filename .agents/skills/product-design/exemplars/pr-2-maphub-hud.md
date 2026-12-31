# Exemplar: MapHub tabs and HUD shortcut guards

- PR: https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/2
- Merge: `0ff9f96` (commit `06d1b73`)
- Surfaces: MapHub, HUD, Loader
- Mode this teaches: Harden

## Decision worth repeating

On a narrow map, keep both jobs reachable: choose a gallery, or plan a visit. Do not let Close crowd the tabs off the screen. Tour shortcuts must not fire while the visitor is typing or holding a modifier.

## Why

Plan a visit is a real visitor job (hours, tickets, eCitizen). If the segmented control overflows, that job disappears. Global M / O / 1–9 handlers otherwise steal keys from the browser or from future fields.

## What shipped

- Small screens: Close sits with the title; Galleries / Plan a visit move to the next row.
- Tabs use `role="tablist"` / `tab` / `tabpanel`, `aria-selected`, and `aria-controls`.
- Map entrance is about 200ms; reduced motion drops the transform.
- HUD key handler ignores ctrl/meta/alt, `repeat`, and input/textarea/select/contenteditable.
- Loader slim bar gained `aria-valuemin` and `aria-valuemax`.
- First-load fade shortened to about 400ms; reduced motion skips the wait.

## Repeat

When a header carries two peer modes, stack rather than shrink labels into overflow. When adding tour hotkeys, copy the HUD guard.

## Do not copy blindly

MuseumPlan is still large-screen only. This PR did not decide the 768 px plan layout.
