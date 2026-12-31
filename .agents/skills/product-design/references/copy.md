# Copy

Load for visitor-facing language, accessible names, citations, and credits.

## Voice (observed)

- English UI, with the museum's Swahili name on Intro and Loader.
- Specific and calm. Name the place, the object, and the next action.
- Museum-guide tone in exhibit body text. Do not add hype, jokes, or marketing slogans.
- UI labels are short: Begin the walk, Open the museum map, Map, Close, Got it, Plan a visit.
- Times use the shipped forms: `8:30 am – 5:30 pm` in `MUSEUM.hours`; exhibit ticket copy may spell `8:30 am to 5:30 pm`. Do not "correct" one into the other without an owner decision.

## Canonical names

Use `references/glossary.md`. Room names come from `ROOMS[].name`. Do not rename Hall of Kenya, Great Hall of Mammals, Cradle of Humankind, or Snake Park & Aquarium in UI chrome.

## Actions

Shipped verbs:

- Begin the walk
- Open the museum map
- Map
- Close / Close exhibit / Close map
- Previous / Next
- Reload the tour
- Visit museums.or.ke
- Got it
- Walk / Orbit / Effects

Prefer Verb + object when the control is otherwise ambiguous. Keep Close on exhibit and map dismissals; do not replace with OK or Confirm. This product currently has no destructive account or delete actions.

## Citations and honesty

- Every exhibit panel links `Source: {ex.source.label}` to `ex.source.url`.
- NMK photographs use `PHOTO_CREDIT`.
- Generated panel images use `ILLUSTRATIVE_CREDIT` and `photo.illustrative`.
- `SOURCES.background` is labeled as general history, not museum wall text. Keep that distinction.
- Ticket table cites `SOURCES.rates`.
- Do not invent hours, prices, or exhibit claims.

## Accessible names (observed)

- `Close exhibit`, `Close map`, `Controls help`
- `Toggle walk or orbit`
- `Bloom and ambient occlusion` on Effects
- `Previous room: {name}`, `Next room: {name}`
- `Go to {room}`, `Open exhibit {title}`, `Exhibit {n}: {title}`
- `Plan of {room}`, `Schematic plan of the Nairobi National Museum`
- Joystick: `Move`

When adding a control, give it a name that includes the object.

## Loader and errors

- Loader: Opening the doors; Preparing the {what} · {pct}%
- No WebGL: This browser can't show 3D.
- Crash: The 3D tour stopped unexpectedly.
- Fallback explains the 3D failure and offers reload or browse.

Keep those strings stable unless the Copy task is explicitly about them.

## Rules with IDs

See `rules.md` (`copy/*`).
