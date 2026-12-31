# Patterns

Verified interaction patterns in this tour. Reuse these before inventing a new surface.

## Start the visit

Intro offers two paths: begin on the forecourt, or open the map and pick a room. A valid `?room=` skips Intro.

## One walk, many ways to move

The visitor can walk door to door, use the chip bar previous/next room, pick a numbered exhibit, open Map, or use the minimap. New navigation should join this set rather than add a parallel menu.

## Exhibit reading

Selecting a numbered hotspot, chip, minimap mark, or key 1–9 opens InfoPanel and glides the camera to `exhibit.view`. Walking with the panel open closes it (`Player` calls `select(null)` when movement starts). Escape closes the panel.

## Room change

`goTo` fades to ink, swaps room, shows a title card, then returns control. Door triggers fire only after the visitor has moved, so spawn does not instantly bounce back.

## Map as chooser

MapHub is a full-screen chooser, not a persistent sidebar. Galleries are grouped by level. The schematic plan is a large-screen aid; the list remains the complete chooser on smaller screens.

## Progressive disclosure of controls

Desktop shows Walk/Orbit, Effects, help, and `xl` hint text. Small screens keep Map, a mode toggle, chips, and (on coarse pointers) the joystick. Help is optional, not required to start.

## Performance is a visitor setting

Effects stay off by default. The tour drops quality automatically under load. Do not turn bloom on by default to make a screenshot look richer.

## Photo honesty

If a room has no NMK photograph, the gallery card falls back to the numeral. Illustrative images are labeled. Missing images keep captions.

## Error recovery

If 3D fails, the visitor can still read room intros and open the official museum site. Do not replace Fallback with a blank canvas or a generic crash page.

## Overlay stacking (observed z-index)

- Loader: `z-50`
- Transition / Help: `z-40`
- MapHub: `z-30`
- Intro / InfoPanel: `z-20`
- HUD chrome: `z-10`

A new overlay must pick a layer on purpose and keep Loader above tour chrome.

## Keyboard map (observed)

| Key | Action |
| --- | --- |
| W A S D / arrows | Walk |
| Shift | Hurry |
| Q / E or ← / → | Turn |
| 1–9 | Open exhibit in this room |
| `[` `]` | Previous / next exhibit while panel open |
| O | Walk / orbit |
| M | Map |
| H or ? | Help |
| Esc | Close InfoPanel; close MapHub when `onClose` exists |

Help copy also says Esc closes panels. Help overlay Escape is not implemented in `HUD.tsx` (coverage gap).
