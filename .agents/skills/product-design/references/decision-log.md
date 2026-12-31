# Decision log

New standards need the repository owner's approval and an entry here.

Status values: `proposed` | `accepted` | `rejected`.

---

## Decision: Encode product-design guidance from shipped tour behavior

Status: proposed

Scope: Repository agent instructions and `.agents/skills/product-design/`.

Decision: Add a root `AGENTS.md` trigger and a product-design skill whose references describe the Nairobi National Museum 3D walk as it exists in source and in merged PRs #1–#4. Do not change app behavior in the same change.

Rationale: Coding agents otherwise see shipped UI without the reasons those overlays, credits, motion timings, and recovery paths exist. Vercel's product-design pattern keeps that judgment next to the code.

Evidence:

- https://vercel.com/blog/teaching-agents-product-design-at-vercel
- Owner skill base: product-design operating contract (Shape / Implement / Review / Copy / Harden)
- Source: `README.md`, `src/index.css`, `src/ui/*`, `src/data/*`, `src/store.ts`, `src/three/*`
- Merged PRs: [#1](https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/1), [#2](https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/2), [#3](https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/3), [#4](https://github.com/MOHAMEDBAKULY/museum-of-kenya/pull/4)

Exceptions: Backend-only, telemetry-only, and test-only work with no visitor-visible effect skip the skill.

Bad example: An agent restyles the HUD with a new palette because a screenshot "felt museum-like."

Good example: An agent polishing InfoPanel keeps glass, bone/rust tokens, source links, photo credits, 240ms motion, and reduced-motion opacity, then checks 1440 / 1024 / 768 / 390.

Assumptions: The owner wants agents to follow shipped tour patterns unless a later accepted decision replaces them.

Open decisions: See `coverage-gaps.md` (reduced-motion camera, HUD focus, dialog semantics, ticket table, MuseumPlan at 768, lint rules).

Approver: pending repository owner

---

## Template for later entries

```
## Decision: {name}

Status: proposed | accepted | rejected

Scope:

Decision:

Rationale:

Evidence:

Exceptions:

Bad example:

Good example:

Assumptions:

Open decisions:

Approver:
```
