# product-design skill

Load this directory for any work that changes what a visitor sees, understands, chooses, or does in the Nairobi National Museum 3D walk.

## Load order

1. Repository root `AGENTS.md` (when to load this skill).
2. This file (load order, validation, governance).
3. `SKILL.md` (operating contract, request mode, workflow, verification).
4. Routed references under `references/`, then matching `exemplars/`.
5. Canonical product sources in the repo: `README.md`, `src/index.css`, `src/data/rooms.ts`, `src/data/sources.ts`, and the `src/ui/` components for the surface in scope.

Do not skip `SKILL.md`. Resolve the request mode before reading implementation files or proposing UI.

## Validation

Before treating a statement as a standard:

- Trace it to current source, a merged PR or commit, or an accepted decision-log entry.
- Separate observed shipped behavior from an accepted rule. Shipped code is evidence, not automatic precedent.
- If the code and a reference disagree, trust the current source and record the mismatch in `references/coverage-gaps.md`.
- Mark anything unverified as a coverage gap or open question. Do not invent a token, name, flow, or copy rule.

After loading, be able to name the surface, the request mode, and the references used.

## Governance

- New standards, policy choices, and unresolved product decisions stay with the repository owner.
- A new or changed standard needs the owner's approval **and** an entry in `references/decision-log.md`.
- Record scope, rationale, evidence, exceptions, and a bad/good example.
- Prefer the narrowest destination: canonical source, routed reference, exemplar, lint/eval check, or coverage gap.
- Keep deterministic checks mechanical. Keep judgment in prose with its evidence.
- Never promote one screenshot, one shipped file, or one reviewer comment into a universal rule by itself.
- Objective, low-false-positive rules with a concrete fix may become lint rules. Until then, list them as candidates in `references/rules.md`. This repo currently uses oxlint; do not add a rule that cannot run here without owner approval.

## What this skill does not own

Component implementation stays in `src/`. Design tokens stay in `src/index.css`. Room, exhibit, and citation facts stay in `src/data/`. This skill routes to those sources; it does not duplicate them as a second design system.
