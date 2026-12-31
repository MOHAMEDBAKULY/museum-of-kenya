# Interface quality

Load for implementation, material visual change, Harden, or full Review.

Canonical tokens and type live in `src/index.css`. Fonts are loaded in `src/main.tsx`. Do not invent a second palette.

## Tokens (verified in `src/index.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--font-serif` | Instrument Serif, Times New Roman, serif | Room names, exhibit titles, hero |
| `--font-sans` | Inter Variable, ui-sans-serif, system-ui, sans-serif | Body and controls |
| `--color-ink` | `#0b0a09` | Page background, dark chrome |
| `--color-ink-2` | `#171513` | Nested dark panels |
| `--color-bone` | `#efe7da` | Primary text and primary buttons |
| `--color-bone-2` | `#d9ccb6` | Secondary text |
| `--color-rust` | `#c4622d` | Eyebrows, numerals, active accents |
| `--color-muted` | `#9c9286` | Quiet labels |

Shared classes:

- `.eyebrow` — 10.5px, `0.28em` tracking, uppercase
- `.glass` — ink at 62% with blur, bone 12% border
- `.scrollbar-thin` — thin bone-dark scrollbar
- `.rise` — 260ms intro entrance; disabled under `prefers-reduced-motion`
- `.hotspot-ring` — pulse; disabled under `prefers-reduced-motion`

`index.html` sets `theme-color` to `#0b0a09` and `lang="en"`.

## Hierarchy

- Hero and room names use serif, tight leading.
- Eyebrows in rust or muted mark place, level, or section.
- Primary actions are bone pills with ink text (`Begin the walk`, `Map`).
- Secondary actions are glass pills.
- One primary action per overlay. Intro pairs Begin the walk with Open the museum map.

## Layout and chrome

- The 3D canvas is full-viewport and fixed. Overlays sit above it.
- HUD: room identity top left; mode / Effects / help / Map top right; minimap; exhibit chip bar; optional desktop hints at `xl`.
- InfoPanel: bottom sheet on small screens (`max-h-[62vh]`), right rail from `sm` (`w-[400px]`).
- MapHub: full-screen dialog. MuseumPlan is `lg:block` only; below `lg` the gallery list is the map.
- Coarse pointer: minimap moves to top right; chip bar lifts; Joystick appears in walk mode.

Breakpoints observed in UI code: Tailwind `sm` (640), `lg` (1024), `xl` (1280). Verification still uses 1440, 1024, 768, and 390 px as required by this skill.

## Motion

Shipped UI motion to reuse, not reinvent:

- Intro `.rise`: 260ms, stagger 40–180ms
- InfoPanel: 240ms transform/opacity; reduced motion keeps opacity only
- MapHub: 200ms opacity + slight scale/translate; reduced motion disables transform
- Buttons on Intro, InfoPanel, MapHub, Fallback: 150ms, `active:scale-[0.97]`, `focus-visible:outline-2 outline-offset-2 outline-bone`
- MuseumPlan and Joystick: 160ms ease-out; reduced motion disables those transitions
- Loader fade: 400ms; reduced motion skips the wait
- Room change fade: `FADE_MS` 650ms in `src/store.ts`

Honor `prefers-reduced-motion`. CSS already disables `.rise` and `.hotspot-ring`. Several 3D motions do not yet; see `coverage-gaps.md`.

## Controls

- Prefer native `button` with `type="button"`.
- Icon or terse controls need an accessible name (`Close exhibit`, `Controls help`, `Go to {room}`).
- Pressed toggles use `aria-pressed` (Walk/Orbit group, Effects).
- Map sections use tablist / tab / tabpanel.
- SVG room, door, and exhibit targets that act as buttons use `role="button"`, `tabIndex={0}`, Enter/Space, and a visible focus stroke.

## Responsive checks

At 1440, 1024, 768, and 390 px, confirm:

- Intro hero, CTAs, and hours footer remain usable; short viewports can scroll.
- HUD title truncates rather than colliding with Map.
- Chip bar scrolls horizontally; exhibit titles stay on one line.
- InfoPanel does not trap content; long titles wrap (`break-words`, `min-w-0`).
- MapHub tabs and Close remain reachable; ticket table remains readable or is recorded as a gap.
- Coarse layout at 390: Joystick, look-drag, and InfoPanel sheet do not cover the primary action without a way back.

## Do not

- Add a light theme, new accent colors, or a third typeface without owner approval.
- Override `.glass` into opaque cards that hide the museum.
- Use motion longer than the shipped overlay timings without a recorded reason.
- Claim a layout is verified without rendering those four widths.
