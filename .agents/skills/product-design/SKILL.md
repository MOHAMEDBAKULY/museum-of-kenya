---
name: product-design
description: >-
  Use whenever work changes what a visitor sees, understands, chooses, or does
  in the Nairobi National Museum 3D walk: shaping flows; building or reviewing
  Intro, Map, HUD, InfoPanel, Minimap, MuseumPlan, Joystick, Loader, Fallback,
  hotspots, or 3D tour chrome; improving copy, citations, layout, motion,
  accessibility, responsive behavior, or loading and error states. Trigger on
  design, UX, UI, usability, flow, map, exhibit, gallery, walk, polish, audit,
  or production-ready requests. Also use when data or 3D behavior changes a
  visitor-visible outcome. Skip backend-only, telemetry-only, or test-only work
  with no visitor-visible effect.
---

# Product design — Nairobi National Museum 3D walk

Source pattern: https://vercel.com/blog/teaching-agents-product-design-at-vercel

Working code is not enough. Choose the right interaction for a museum walk, make room and exhibit scope clear, cover reality beyond the happy path, and verify the rendered result.

Pass this skill to any helper or cloud agent doing the work.

## Operating contract

- **Start with the job, not the pixels.** Identify who is visiting, what they are trying to do (enter, walk, open an exhibit, jump rooms, plan a visit, recover from a 3D failure), the product object involved (room, exhibit, door, ticket fact), and what the system will change.
- **Define the outcome before the output.** Current visitor problem, desired behavior, success signal, and non-goals come before choosing a surface or component.
- **Use evidence, not taste.** Trace decisions to `src/data/`, `src/index.css`, `README.md`, this skill, an accepted decision-log entry, or a verified adjacent pattern in the same surface.
- **Separate facts from decisions.** Mark assumptions and open product choices explicitly. Open design questions go to the repository owner before implementation.
- **Treat shipped code as evidence, not automatic precedent.** It proves what exists, not why it is correct.
- **Choose the smallest coherent intervention.** Prefer better defaults, existing overlays, or reuse of HUD / Map / InfoPanel before adding UI.
- **Decide before decorating.** Settle information architecture, control semantics, interaction, and states before styling or rewriting copy.
- **Design every reachable state.** Include only states the tour can actually enter, but do not stop at the populated success case.
- **Verify the real surface.** Source inspection establishes behavior; a rendered interface establishes visual and interaction quality. Never claim visual verification from code alone. Check 1440, 1024, 768, and 390 px, and `prefers-reduced-motion`.
- **Keep one visitor-facing entry point.** Invoke `product-design`; route internally to the references below.

## Request modes

Resolve the mode from the user's verb and artifact before acting. When intent is ambiguous, use the narrowest mode the verb supports. A URL, screenshot, route, or component identifies scope; it does not by itself authorize edits.

| Mode | Typical request | Required behavior |
| --- | --- | --- |
| Shape | "Design this flow", "How should this work?", brief without settled UI | Frame the problem and evidence, compare material alternatives, then define the flow, states, acceptance criteria, risks, and open decisions. Do not edit unless asked. |
| Implement | "Build", "fix", "improve", "make compliant" | Resolve material product decisions, then implement the smallest coherent end-to-end change within scope. Do not absorb unrelated review findings. |
| Review | "Audit", "critique", "what's wrong?", code review | Inspect source and rendered evidence, then report prioritized findings. Do not edit unless asked. |
| Copy | "Fix the copy", "rewrite these errors" | Edit visitor-facing language, accessible names, and directly required JSX only. Report structural blockers without silently broadening scope. |
| Harden | "Polish", "production-ready", "handle edge cases" | Preserve the settled product direction while fixing state, resilience, responsive, accessibility, and finish defects. |

A material decision changes the visitor's task, default, scope, consequence, navigation, interaction surface, or reachable states. Copy mechanics, token replacement, and established component substitutions usually are not material.

## Decision authority

Resolve conflicts in this order:

1. The user's explicit goal and constraints.
2. Verified visitor/product evidence and system truth (`src/data/rooms.ts`, `src/data/sources.ts`, runtime behavior).
3. Repository-canonical guidance: root `AGENTS.md`, this skill, `README.md`, `src/index.css` tokens.
4. Accepted product/design decisions and exemplars with stable evidence.
5. Verified adjacent shipped patterns in the same product area.
6. General interface heuristics.

## Workflow

### 1. Set scope and mode

Name the target surface and request mode in the work plan or review notes.

### 2. Load product context

Before proposing UI, read the `AGENTS.md` chain, `README.md`, the relevant `src/ui/` and `src/three/` files, and the data that determines rooms, exhibits, citations, tickets, and deep links.

### 3. Model the product decision

For Shape, Implement, Harden, full Review, or any material product/flow change, read `references/product-judgment.md` and write a compact internal brief covering visitor, job, current behavior, desired outcome, success signal, non-goals, object, scope, action, consequence, reversibility, permissions, and open decisions.

### 4. Map the surface and states

Inventory entry points, visible regions, overlays, transitions, exits, and return paths. Map only reachable states, including loading, empty, sparse, populated, error, fallback, disabled, stale photo, reduced-motion, coarse-pointer, and responsive variants. Read `references/surfaces.md`.

### 5. Load the routed references

| Need | Load |
| --- | --- |
| Product/flow/control decision | `references/product-judgment.md` + `references/patterns.md` |
| Implementation, material visual change, or full review | `references/interface-quality.md` |
| Copy, citations, or accessible names | `references/copy.md` + `references/glossary.md` + `references/surfaces.md` |
| Layout, typography, color, spacing, motion | `references/interface-quality.md` + `src/index.css` |
| Overflow, long titles, missing photos, WebGL failure, network | `references/resilience.md` |
| Deterministic checks vs judgment | `references/rules.md` |
| Missing standards | `references/coverage-gaps.md` |
| Repeat a shipped decision | matching file in `exemplars/` |

### 6. Decide, then implement

For each non-mechanical change, be able to answer: what visitor problem does this solve, why is this control or overlay appropriate, what consequence must the interface communicate, which evidence supports the decision, and what is the smallest coherent change?

### 7. Verify

1. Confirm the primary job and acceptance criteria.
2. Run `npm run lint` and `npm run build`.
3. Inspect 1440, 1024, 768, and 390 px.
4. Exercise every materially changed reachable state, including `?room=`, `?clean`, WebGL fallback if touched, and coarse-pointer layout if touched.
5. Verify keyboard order, focus movement, loading behavior, and pointer/touch targets.
6. Test long exhibit titles, missing photos, constrained width, and `prefers-reduced-motion`.
7. Do not claim visual quality from code alone.

## Product design standards

These are operating standards for this tour. Surface-specific rules live in the references.

- Make the visitor's primary task and primary action unmistakable: Begin the walk, open a numbered exhibit, or choose a room on the map.
- Preserve the walk mental model: one continuous tour through named rooms, numbered exhibits, and doorways.
- Name the exact room, exhibit, and consequence of important actions.
- Use navigation for rooms and doors; use selection for exhibits.
- Prefer the existing overlay for the job (InfoPanel, MapHub, Help, Fallback) before adding a new surface.
- Keep visitor facts sourced. Do not present generated imagery as an NMK photograph.
- Preserve the dark ink / bone / rust visual system and Instrument Serif + Inter.
- Respect `prefers-reduced-motion` for UI animation. Camera and 3D motion gaps are listed in `coverage-gaps.md`.
- Keep loading labels stable; use the existing Loader progress affordance.
- Do not add decorative novelty, motion, or copy unless it clarifies structure, state, or the museum setting.

## Review output

Lead with findings, ordered by visitor impact:

- **P0:** blocks entering or continuing the walk, creates severe accessibility failure, or can cause unrecoverable visitor harm.
- **P1:** likely task failure, misleading exhibit or ticket fact, missing critical state, or major responsive/accessibility defect.
- **P2:** meaningful friction, inconsistency, weak hierarchy, or recoverability issue.
- **P3:** minor craft or consistency improvement.

For each finding include: file/line or rendered location, verification status, canonical source, visitor consequence, and smallest concrete fix.

## Skill integrity

- Add or change a rule only after current-source verification and owner acceptance.
- Record the change in `references/decision-log.md`.
- Prefer the narrowest destination: canonical source, routed reference, exemplar, lint/eval check, or coverage gap.
