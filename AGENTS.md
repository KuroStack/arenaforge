# AGENTS.md — ArenaForge

## Project context

ArenaForge is aiming to be a browser-based, deterministic 3D battle simulation and cinematic production platform (player + AI characters, extensible action system, Three.js rendering, future Blender pipeline). **Today it is only a headless simulation skeleton (`src/simulation/`) plus a non-working React/R3F shell.** No combat, input, AI, renderer, or E2E tests exist. Do not assume features from the vision exist — check [docs/IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md).

Stack: TypeScript 5 (strict), Vite 5, React 18, three 0.164, @react-three/fiber 8, Vitest 1. (`@react-three/rapier`, `drei`, `playwright` are installed but unused.)

## Documentation map

- [docs/PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) — what exists vs vision
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — actual architecture, flows, determinism defects
- [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) — requirement IDs and status
- [docs/IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md) — inventory, bugs, command results
- [docs/GAMEPLAY_SPECIFICATION.md](docs/GAMEPLAY_SPECIFICATION.md) — current vs intended rules
- [docs/TESTING_STRATEGY.md](docs/TESTING_STRATEGY.md) — commands and quality gates
- [docs/TECHNICAL_DECISIONS.md](docs/TECHNICAL_DECISIONS.md)
- [docs/REVIEW_GUIDELINES.md](docs/REVIEW_GUIDELINES.md)

`README.md`, `SUCCESS_CRITERIA.md`, `CHANGES_SUMMARY.md`, `M1.2_SUMMARY.md` are historical and partly false; do not rely on them.

## Engineering principles

- Keep `tsconfig` strictness; no `any` in new code.
- `src/simulation/` must never import `three`, `react*`, DOM/`window`/`document`, or use `Math.random`/`Date.now`/`performance.now`.
- Simulation is deterministic: fixed timestep, seeded RNG only, same seed + inputs ⇒ same state. Rendering reads simulation snapshots and never drives outcomes.
- All state changes by players/AI go through command → validation → execution. Never bypass validation.
- Small, focused changes; preserve public interfaces unless a change is justified and documented; no new dependencies without need.

## Workflow

1. Inspect code and existing tests before editing.
2. Write/update tests first; see them fail.
3. Implement incrementally.
4. Run relevant unit tests → integration tests → Playwright (when it exists and is relevant) → full suite.
5. Run `npx tsc --noEmit` and `npm run build`.

Commands: `npx vitest run` · `npm run test:unit` · `npm run test:integration` · `npx tsc --noEmit` · `npm run build`. Current state: tsc, build and vitest (59 tests) pass. `npm run test:e2e` is still broken (no E2E exists) and there is no lint.

## Quality rules

Never delete or weaken tests to pass; never hide failures; never claim a test passed unless it ran; never add rendering deps to simulation; never bypass action validation; never add nondeterminism without explicit approval; never touch unrelated functionality; keep docs in step with code.

## Report format (every task, concise, task-only)

Files changed · implementation summary · tests run + results · build/type-check result · known issues · remaining limitations. Mark blocked/unavailable checks explicitly with the reason.
