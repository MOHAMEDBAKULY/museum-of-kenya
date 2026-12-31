# Resilience

Load when work touches overflow, missing media, WebGL, loading, streaming rooms, touch, or constrained viewports.

## Reachable failure states (verified)

| State | What the visitor sees | Source |
| --- | --- | --- |
| No WebGL | Fallback: reason, Reload the tour, Visit museums.or.ke, room cards | `src/ui/ErrorBoundary.tsx`, `src/App.tsx` |
| Scene crash | Same Fallback with optional Details | `ErrorBoundary` |
| First load | Full-screen "Opening the doors" with percent and asset kind | `src/ui/Loader.tsx` |
| Later room stream | Slim top progress bar | `Loader` |
| Missing exhibit photo | Image hides; 4/3 ink placeholder and caption remain | `src/ui/InfoPanel.tsx` (PR #1) |
| Missing fallback cover | Cover hides; room text remains | `RoomCover` in `ErrorBoundary.tsx` |
| Hidden tab | Canvas frameloop pauses | `src/three/Scene.tsx` |
| Slow device | PerformanceMonitor drops shadows, post, then LOD | `src/store.ts` |
| Phone / coarse pointer | `mobile` forces low detail, no post, half-size shadows | `store.ts`, `Scene.tsx` |

## Content and overflow

- Long exhibit titles, kickers, and eyebrows wrap (`break-words`, `text-balance`, `min-w-0`) — InfoPanel, PR #1.
- Fallback error details use `break-words`.
- HUD room name uses `truncate`.
- Map gallery names and taglines use `truncate`.
- Chip bar is `overflow-x-auto`.
- Intro overlay scrolls on short viewports (`overflow-y-auto`, `touch-pan-y`) while empty areas stay pass-through for the 3D background (PR #3).
- InfoPanel body scrolls inside the glass shell.

## Input resilience

- HUD shortcuts ignore ctrl/meta/alt, key repeat, and focused input/textarea/select/contenteditable (PR #2).
- Joystick captures the pointer, ignores other pointer ids, and resets on up, cancel, and lost capture (PR #4).
- Walk collisions with room obstacles are skipped on `mobile`.
- `body` uses `overflow: hidden` and `touch-action: none`; overlays that must scroll re-enable pan (`Intro`, Fallback).

## Honesty under missing assets

- Rooms without NMK photographs are documented in `README.md` (`hasPhotos: false` on several rooms). Do not invent photos.
- Generated images in panels must keep `ILLUSTRATIVE_CREDIT`.
- A broken photo must not remove the caption or credit.

## Checks

- Resize through 1440, 1024, 768, 390.
- Open an exhibit with a long title.
- If media handling changed, simulate a bad `src` and confirm caption remains.
- If load or error UI changed, confirm Loader and Fallback copy still name the next action.
- If motion changed, re-check with `prefers-reduced-motion: reduce`.

## Not yet handled as a standard

See `coverage-gaps.md` for reduced-motion camera glides, ticket-table overflow, Help dialog Escape, and HUD focus rings.
