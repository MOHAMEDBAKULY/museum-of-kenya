# Product judgment

Load for Shape, Implement, Harden, full Review, or any material change to the walk, map, exhibit reading, or visit planning.

## Product

This app is a browser tour of the **Nairobi National Museum** on Museum Hill. The visitor starts on the forecourt, walks galleries, opens numbered exhibits, and can jump rooms from the map. It is a visit aid, not a ticket shop and not the museum's official website.

Canonical facts live in:

- `README.md` — product description, controls, known gaps
- `src/data/rooms.ts` — 14 spaces, doors, exhibits, `TOUR_ORDER`
- `src/data/sources.ts` — `MUSEUM` visitor info, citations, photo credits

## Visitor jobs

| Job | Primary surface | Success |
| --- | --- | --- |
| Understand what this is and start | Intro | Visitor begins the walk or opens the map |
| Recover when 3D cannot run | Fallback | Visitor can reload or browse rooms and photos |
| Wait for first load | Loader | Progress is named; UI appears after assets settle |
| Walk or orbit a room | HUD + 3D scene | Visitor can move, look, and know which room they are in |
| Read an exhibit | Hotspot + InfoPanel | Title, body, photo credit, and source are readable |
| Jump to a room | MapHub, MuseumPlan, chip bar, doors | Visitor arrives in the named room |
| Plan a physical visit | MapHub "Plan a visit" | Hours, address, payment, and 2026 tickets are findable |
| Use a phone | Joystick + coarse HUD | Walk and look work without a keyboard |

## Brief template

Write this internally before material UI work:

- Visitor:
- Job:
- Current behavior:
- Desired outcome:
- Success signal:
- Non-goals:
- Object (room / exhibit / door / ticket fact / control):
- Scope:
- Action:
- Consequence:
- Reversibility:
- Permissions: none in this client-only tour; do not invent accounts or tickets checkout
- Open decisions:

## Judgment rules

- Keep the 14 named spaces. Do not add "Great Apes" as a permanent gallery; `README.md` records that the official site does not list it.
- The floor plan is schematic. Do not present MuseumPlan as a surveyed layout.
- Deep links (`?room=`, `?at=`, `?clean`, `?hq`) are part of the product. Changing them is a material navigation decision.
- Effects (bloom and ambient occlusion) stay off unless the visitor asks (`Effects` or `?hq`) and the device is not treated as mobile.
- Do not add settings, accounts, or unrelated configuration to solve a walk or reading problem.
- If a change would alter hours, prices, room names, or exhibit claims, treat it as a content decision and require a cited source in `src/data/sources.ts`.

## Open product questions

See `coverage-gaps.md`. Do not silently decide them in implementation.
