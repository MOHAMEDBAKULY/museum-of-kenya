# Surfaces

Load when the task names a screen, overlay, or control. Each surface lists when to load it, the canonical owner, and observed behavior. Unverified items belong in `coverage-gaps.md`.

## Intro

Load when: first visit without `?room=`.

Canonical owner: `src/ui/Intro.tsx`, `src/data/sources.ts`.

- Eyebrow: `Nairobi · Museum Hill`; `{n} spaces · one walk` from `sm`.
- Swahili line: `MUSEUM.swahili` (`Makumbusho ya Kitaifa ya Nairobi`).
- Hero: Nairobi National / Museum.
- Primary: **Begin the walk** → `goTo('forecourt')`.
- Secondary: **Open the museum map** → phase `map`.
- Footer: Hours, Where; Visitors say from `sm`.
- Overlay scrolls; 3D forecourt drifts behind.

## Loader

Load when: asset progress UI.

Canonical owner: `src/ui/Loader.tsx`.

- First visit: `Makumbusho ya Kitaifa`, **Opening the doors**, percent, and a named asset kind (`museum photographs`, `specimens`, `type`, `galleries`).
- Later streams: 2px rust bar with progressbar values.
- Reduced motion skips the first-load fade wait.

## Map hub

Load when: museum map, gallery list, or visit planning.

Canonical owner: `src/ui/MapHub.tsx`, `src/ui/MuseumPlan.tsx`.

- Dialog label: Museum map. Title: **Choose where to stand**.
- Tabs: **Galleries**, **Plan a visit**.
- Galleries grouped by `LEVEL_LABEL`: Museum grounds, Ground floor, Upper floor.
- Current room in tour uses rust border.
- MuseumPlan: schematic SVG, `lg` and up; rooms are keyboard buttons; caption **Schematic, not to scale**.
- Plan a visit: hours, night tours, address, contact, rating, payment, 2026 admission table, rates source.
- Escape and Close call `onClose`. From Intro, that returns to the intro screen. From the tour, that closes the overlay and leaves the visitor in the current room.

## HUD

Load when: in-tour chrome.

Canonical owner: `src/ui/HUD.tsx`.

- Identity: `Start` or `Room {numeral}` · level; serif room name; tagline from `sm`.
- Walk / Orbit: segmented control from `sm`; single toggle below `sm`.
- **Effects**: desktop, not `mobile`; `aria-pressed`.
- **?** help: `sm` and up.
- **Map**: always; bone primary.
- Shortcuts: M map, O mode, H or ? help, 1–9 exhibits. Guards in PR #2.
- Chip bar: previous room, numbered exhibits, next room name.
- Desktop hints at `xl` when no exhibit is open.
- Help overlay lists controls and **Got it**. Help copy says Esc closes panels; Help itself has no Escape handler in source (coverage gap).

## Minimap

Load when: current-room plan.

Canonical owner: `src/ui/Minimap.tsx`.

- Shows room bounds, obstacles, rust door marks, numbered exhibits, visitor heading.
- Doors and exhibits are keyboard buttons with `aria-label` and `<title>`.
- Hidden (`opacity-0`) on coarse pointers while an exhibit is selected.

## Info panel

Load when: exhibit reading.

Canonical owner: `src/ui/InfoPanel.tsx`.

- Eyebrow: room · `{idx+1}/{n}`.
- Title, kicker, optional photo, body paragraphs, `Source: {label}`.
- Photo credit: NMK or illustrative, rust when illustrative.
- Close, Previous, Next; Escape closes; `[` `]` and PageUp/PageDown step exhibits.
- `aria-live="polite"`; `aria-hidden` when closed.

## Hotspots

Load when: in-room exhibit markers.

Canonical owner: `src/three/Hotspots.tsx`.

- Numbered bone/rust markers; title chip when near, selected, or hovered.
- `aria-label`: `Exhibit {n}: {title}`.
- Hidden when `?clean`.

## Joystick

Load when: touch walk.

Canonical owner: `src/ui/Joystick.tsx`.

- Shown when coarse pointer and walk mode.
- Label **Walk**; `aria-label="Move"`; `role="application"`.
- Drag elsewhere on the canvas to look.

## Transition

Load when: room change.

Canonical owner: `src/ui/HUD.tsx` (`Transition`), `src/store.ts` (`goTo`).

- Full-screen ink fade, then numeral, level, room name, tagline, tags.
- Title card lasts about 2600ms. Fade is 650ms.

## Fallback

Load when: WebGL missing or scene error.

Canonical owner: `src/ui/ErrorBoundary.tsx`.

- Names the failure, offers Reload the tour and Visit museums.or.ke, then lists all rooms with optional covers.

## 3D scene

Load when: rooms, camera, lighting, streaming, or post-processing change what the visitor sees.

Canonical owner: `src/three/Scene.tsx`, `src/three/Player.tsx`, room modules.

- Intro/map: Drift camera over the forecourt.
- Tour walk: eye height 1.65; WASD / arrows; Q/E or left/right turn; Shift hurries.
- Orbit: drag, scroll zoom, right-drag pan.
- Portrait FOV 70, otherwise 55.
- Only the current room and loaded neighbors mount.
- `?clean` hides HUD, InfoPanel, Map, hotspots, and Transition.

## Deep links

- `?room={id}` skips Intro and opens that room.
- `?at=x,z,yaw,pitch` sets spawn.
- `?hq` requests effects when not mobile.
- Invalid `room` falls through to Intro.

## Document title and meta

`index.html`: title `Nairobi National Museum · A 3D walk`; description names Hall of Kenya, Great Hall of Mammals, Cradle of Humankind, and Snake Park.
