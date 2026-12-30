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
- [docs/README.md](docs/README.md) — roadmap pack guide

`README.md`, `SUCCESS_CRITERIA.md`, `CHANGES_SUMMARY.md`, `M1.2_SUMMARY.md` are historical and partly false; do not rely on them.

**Source-of-truth rule:** current source, tests and executed checks override docs, milestone labels and conversation summaries. If docs disagree with code, report it and update docs when task scope permits. Roadmap/task prompts: [docs/roadmap/MASTER_ROADMAP.md](docs/roadmap/MASTER_ROADMAP.md), [docs/roadmap/TASK_INDEX.md](docs/roadmap/TASK_INDEX.md), `docs/roadmap/tasks/`; they are targets, not proof of implementation.

## Engineering principles

- Keep `tsconfig` strictness; no `any` in new code.
- `src/simulation/` must never import `three`, `react*`, DOM/`window`/`document`, or use `Math.random`/`Date.now`/`performance.now`.
- Simulation is deterministic: fixed timestep, seeded RNG only, same seed + inputs ⇒ same state. Rendering reads simulation snapshots and never drives outcomes.
- All state changes by players/AI go through command → validation → execution, and commands are **re-validated at execution time**. Never bypass validation.
- Renderer consumes snapshots/events and never mutates simulation state; AI produces commands only.
- Small, focused changes; preserve public interfaces unless a change is justified and documented; no new dependencies without need.

## Workflow

1. Inspect code and existing tests before editing.
2. Write/update tests first; see them fail.
3. Implement incrementally.
4. Run relevant unit tests → integration tests → Playwright (when it exists and is relevant) → full suite.
5. Run `npx tsc --noEmit` and `npm run build`.

Commands: `npx vitest run` · `npm run test:unit` · `npm run test:integration` · `npx tsc --noEmit` · `npm run test:e2e` · `npm run build`. Current state: tsc, build and vitest (59 tests) pass. `npm run test:e2e` (Playwright, 2 startup specs) passes; run `npx playwright install chromium` first on a fresh machine. There is no lint.

## Git workflow

- One branch per task (or per milestone for tiny related tasks), named `<phase>/<task-id>-<slug>` (e.g. `p1/t04-command-queue`). Branches are stacked: create each from the previous unmerged one when tasks depend on each other; the owner merges them into `main`.
- Commit on the task branch with a descriptive message. **Never push, never open a PR, never merge.**
- Record every branch (name, base, tasks, what was added, verification, commit) in the **untracked** `BRANCH_LOG.md` (listed in `.git/info/exclude`; never `git add` it).

## Quality rules

Never delete or weaken tests to pass; never hide failures; never claim a test passed unless it ran; never add rendering deps to simulation; never bypass action validation; never add nondeterminism without explicit approval; never touch unrelated functionality; keep docs in step with code.

## Report format (every task, concise, task-only)

Files changed · implementation summary · tests run + results · build/type-check result · known issues · remaining limitations. Mark blocked/unavailable checks **BLOCKED** with the reason (a missing suite is not PASS). One final report, max 200 words, current task only; do not start the next task; stop after the report.
