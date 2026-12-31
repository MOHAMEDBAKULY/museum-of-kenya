# Glossary

Canonical product names. If UI copy and this list disagree, trust `src/data/` and `index.html`, then update this file after owner review.

## Product

| Term | Use |
| --- | --- |
| Nairobi National Museum | Official English name |
| Makumbusho ya Kitaifa ya Nairobi | Swahili name (`MUSEUM.swahili`) |
| Makumbusho ya Kitaifa | Short Swahili line on the Loader |
| Nairobi National Museum · A 3D walk | Document title |
| Museum Hill | Location eyebrow and address |
| the walk / the tour | The 3D experience |
| National Museums of Kenya / NMK | Photo and institutional credit |

Do not call the product "Museum of Kenya" in visitor UI. The git repo name is `museum-of-kenya`; the shipped title is Nairobi National Museum.

## Levels

| `Level` | Label |
| --- | --- |
| `grounds` | Museum grounds |
| `ground` | Ground floor |
| `upper` | Upper floor |

## Rooms (`TOUR_ORDER`)

| Id | Numeral | Name |
| --- | --- | --- |
| `forecourt` | 0 | The Forecourt |
| `hall-of-kenya` | I | Hall of Kenya |
| `birds` | II | Birds of East Africa |
| `mammals` | III | Great Hall of Mammals |
| `cradle` | IV | Cradle of Humankind |
| `asian-african` | V | Asian African Heritage |
| `numismatic` | VI | Numismatic Exhibition |
| `creativity` | VII | Creativity Gallery |
| `historia` | VIII | Historia ya Kenya |
| `cycles` | IX | Cycles of Life |
| `joy-adamson` | X | Joy Adamson Gallery |
| `courtyard` | XI | Ahmed's Courtyard |
| `snake-park` | XII | Snake Park & Aquarium |
| `gardens` | XIII | Botanic Gardens & Nature Trail |

HUD shows `Start` for numeral `0`, otherwise `Room {numeral}`.

## Controls and modes

| Term | Meaning |
| --- | --- |
| Walk | First-person movement |
| Orbit | Inspect the room from outside the walk camera |
| Effects | Bloom and ambient occlusion |
| Map | Opens MapHub during the tour |
| clean | `?clean` hides tour chrome |
| hq | `?hq` requests effects on non-mobile |

## Credits

| Constant | Meaning |
| --- | --- |
| `PHOTO_CREDIT` | NMK photograph |
| `ILLUSTRATIVE_CREDIT` | Generated image, not a photograph of the exhibit |

## Visitor facts

Hours, address, phone, email, payment, rating, and tickets live on `MUSEUM` in `src/data/sources.ts`. Quote those strings; do not paraphrase prices.
