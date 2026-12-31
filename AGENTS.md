# Agent instructions

This repository is a browser-based 3D walk of the Nairobi National Museum. Coding agents working here must follow the product-design skill whenever a change can affect what a visitor sees, understands, chooses, or does.

## Load product-design

Load `.agents/skills/product-design/` for any work that changes:

- pages, overlays, HUD, maps, hotspots, loaders, or the 3D tour chrome
- copy, labels, accessible names, citations, or visitor information
- navigation, camera modes, keyboard or touch controls, or deep links
- layout, typography, color, spacing, motion, or responsive behavior
- loading, empty, error, fallback, or reduced-motion states
- backend or data changes that alter a visitor-visible outcome (room text, photos, tickets, hours, sources)

Start with `.agents/skills/product-design/AGENTS.md`, then `SKILL.md`.

## Skip product-design

Skip the skill for:

- backend-only work with no visitor-visible effect
- telemetry-only work (including `@vercel/analytics` wiring that does not change UI)
- test-only work with no shipped UI impact
- generated files, lockfiles, and documentation that does not change the product surface

When unsure, load the skill. A URL, screenshot, or component name identifies scope; it does not by itself authorize edits.

## Governance

New product or UI standards need the repository owner's approval and an entry in `.agents/skills/product-design/references/decision-log.md`. Do not invent a standard from one screenshot, one shipped file, or one review comment.
