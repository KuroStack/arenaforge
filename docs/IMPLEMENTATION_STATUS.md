# ArenaForge — Implementation Status (audit 2026-12-30)

Line numbers refer to the repository at audit time. "Verified" = executed during audit.

## 0. Post-audit fixes (same day)

Fixed after the audit: D-1 (clock now consumes real `dt`, integer tick counter, `advance()` returns steps; engine runs one `updateState(1/60)` per step), D-2 (DOM moved outside `<Canvas>`; `App` now renders a placeholder lit cube, console clean, verified by ad hoc Playwright screenshot), D-3a-e (orphan `src/main.ts` deleted; `demo-simulation.ts` throws instead of `process.exit`; placeholder params prefixed `_`; test typing fixes), D-8 (favicon path). Tests `battleengine.test.ts` and `integration/simulation.test.ts` used `advanceSimulation(0.016)` and expected time>0, which only held because of D-1; changed to 0.02. Added frame-rate-independence tests. Result: `tsc` exit 0, `npm run build` exit 0, `vitest run` 59/59. **Sections below describe the audit-time state; rows D-1, D-2, D-3, D-8 are now resolved.** Playwright added (`@playwright/test` 1.66.1, `playwright.config.ts`, `src/tests/e2e/startup.e2e.ts`: no console/page/network errors on load; canvas draws pixels). `test:e2e` now runs `playwright test`, 2/2 pass. Gameplay E2E (movement, attack, AI, victory, restart) cannot exist yet. Roadmap work since: see [roadmap/STATUS.md](roadmap/STATUS.md) (P0-T05/T06, P1-T01..T03 done: snapshots, state copies (resolves D-6), invalid-delta policy and catch-up cap, `SeededRng` with uint32 normalisation (resolves D-7 seed part); 90 Vitest tests). Still open: D-4, D-5, D-9..D-11, no E2E suite, weak/tautological tests, RNG unused.

## 1. Subsystem inventory

| Subsystem | Implemented | Partially implemented | Missing | Evidence |
|---|---|---|---|---|
| Character model | fields, getters/setters, health clamp, death flag, factory | JSON round-trip (untyped `any`) | stat-based behaviour, actions | `Character.ts:1-139`, `CharacterFactory.ts` |
| Battle state | character list + started flag | — | outcome, winner, event log, entities beyond 2 | `BattleState.ts` |
| Simulation clock | accumulator, 1/60 step | time source misuse by engine | integer ticks, drift-free time | `SimulationClock.ts:14-24`, `BattleEngine.ts:32` |
| RNG | LCG, seed, save/restore | not consumed anywhere | gameplay usage, normalisation | `SimulationClock.ts:49-71` |
| Movement | boundary clamp | `updateCharacterPosition` placeholder | velocity, input-driven motion, collisions | `MovementSystem.ts:11-22` |
| Combat/actions/cooldowns/energy | — | `takeDamage` method only (unused by engine) | everything else | `Character.ts:103` |
| Input & commands | — | — | all | no files |
| AI | — | — | all | no files |
| Lifecycle (win/lose/restart) | `initializeBattle`, `reset` | `reset` drops characters, no restart | outcomes, restart | `BattleEngine.ts:17-25,58-61` |
| Renderer/arena visuals/camera/VFX | — | bare `<Canvas>` only | all | `main.tsx:8-10` |
| Game UI | — | `App.tsx` placeholder text (crashes) | HUD, controls | `App.tsx` |
| Physics (Rapier) | — | dependency only | all | not imported in `src/` |
| Unit tests | 57 pass | many tautological | edge cases | see §4 |
| Integration tests | engine+factory smoke | — | most boundaries | `src/tests/integration/` |
| E2E (Playwright) | — | dependency only | config, specs | no `playwright.config.*`; no `src/tests/e2e` |
| Build/type-check | Vite dev server runs | — | clean `tsc`/build | §2 |

## 2. Verified command results

| Command | Result |
|---|---|
| `npx tsc --noEmit` | **FAIL — 10 errors** (listed in §3) |
| `npm run build` (`tsc && vite build`) | **FAIL** at `tsc`; `vite build` never ran; no `dist/` |
| `npx vitest run` | PASS — 16 files, 57 tests, 0 failed, 0 skipped |
| `npm run test:e2e` | **FAIL** — "No test files found, exiting with code 1" |
| Lint | **Unavailable** — not configured |
| Playwright suite | **Unavailable** — no config, no specs (Chromium binaries exist in `~/Library/Caches/ms-playwright`) |
| `npx vite` + `curl` | HTTP 200 for `/` and `/src/main.tsx` |
| Manual browser load (Playwright MCP, ad hoc, not the repo suite) | Page blank; console errors: React error in `<h1>` inside R3F reconciler → `Canvas` error; `THREE.WebGLRenderer: Context Lost`. No screenshot-based visual verification possible: nothing renders |
| Probe script (vite-node, in scratchpad) | Clock time depends on call count, not dt (see ARCHITECTURE §5) |

## 3. Known bugs / defects

| ID | Severity | Location | Description |
|---|---|---|---|
| D-1 | P1 | `BattleEngine.ts:32,35` | Clock advanced by constant 1/60 per call; movement receives raw dt → frame-rate dependent, inconsistent time bases |
| D-2 | P1 | `main.tsx:8-10`, `App.tsx:16-23` | DOM elements rendered inside R3F `<Canvas>`: runtime crash; app shows nothing |
| D-3 | P1 | `tsc` | Build fails (blocks `npm run build`): see D-3a..e |
| D-3a | | `src/main.ts:2-5` | Imports non-existent `./style.css`/`./assets/*`/`./counter.ts`; orphan template; `#app` not in `index.html` |
| D-3b | | `demo-simulation.ts:38` | `process` needs `@types/node` (not installed) |
| D-3c | | `MovementSystem.ts:17-18` | `noUnusedLocals` violations in placeholder |
| D-3d | | tests: `characterfactory.test.ts:3`, `determinism.test.ts:40`, `deterministic.test.ts:61` | unused imports/vars; `constructor.fromJSON` typed on `Function` |
| D-4 | P2 | `BattleEngine.ts:58-61` | `reset()` empties characters; "restart" not possible without re-init and fresh `Character` objects |
| D-5 | P2 | `BattleEngine.ts:27` | `advanceSimulation` allowed before `initializeBattle` and after a character dies; no battle-over concept |
| D-6 | P2 | `BattleState.ts:8,12` | Aliasing: caller's Character objects are the live state; two engines initialised with the same instances share state (used that way in tests) |
| D-7 | P2 | `SimulationClock.ts:10-11,52` | Seed not coerced to uint32/integer; float time accumulation |
| D-8 | P3 | `index.html:6` | Favicon `/vite.svg` is not in `public/` (dev server returns SPA fallback); `public/` has `favicon.svg` |
| D-9 | P3 | `src/test/setup.ts` | Imports uninstalled `@testing-library/jest-dom`; unreferenced by config (dead) |
| D-10 | P3 | `package.json` | `test:e2e` runs vitest on a non-existent dir; Playwright unused. Unused deps: `@react-three/drei`, `@react-three/rapier`, `playwright`; `three` used only in a smoke test |
| D-11 | P3 | `index.html:7`, `App.tsx:17` | Titles say "M1.1" (stale milestone naming) |

## 4. Test-quality audit

57 tests pass. Meaningful behaviour coverage exists for `Character`, `CharacterFactory`, `BattleState`, `MovementSystem` clamping, `SimulationClock` basic stepping and `BattleEngine` init/reset.

Tests that assert nothing about repo behaviour (`expect(true)` / local constants): `app.test.ts` (2), `browser.test.ts` (3), `rapier.test.ts` (2), `integration/vite.test.ts` (2), `random.test.ts` (2 placeholders), `typescript.test.ts` (3, tests the language), plus tautology lines in `deterministic.test.ts:19`, `threejs.test.ts:16-20` (≈17 + 3 import-smoke).

Determinism tests are weak: `determinism.test.ts:6-25` and `:49-65` compare only `clock.getTime()`; the "different seeds" test has **no assertion**; the RNG "restore" tests (`:27-47`, `:67-88`) never call `nextRandom`, and `:87` asserts `engine` is defined. `nextRandom`/`setSeed` have zero test coverage. Movement `updateCharacterPosition` is never asserted. No test covers frame-rate independence (which currently fails), `fromJSON` stat/alive fidelity, init-before-advance, or engine-driven boundary enforcement.

The `typescript` and `threejs` import tests give no evidence the app works.

## 5. Placeholder / unused code

- `MovementSystem.updateCharacterPosition` (placeholder).
- `Character.attackRange`, `attackDamage`, `movementSpeed`, `rotation`, `currentAction`: data only, no readers in simulation logic.
- `SimulationClock.nextRandom`, `setSeed`, `getDeltaTime`: not used by the engine.
- `demo-simulation.ts`, `src/main.ts`, `src/test/setup.ts`: not reachable from any working entry point.

## 6. Unverified behaviour

Everything visual; all browser behaviours listed in the task (player movement, attack, AI, damage, victory/defeat, restart) — features do not exist. Performance, memory, cross-browser behaviour: not measured.

## 7. Stale documentation

`README.md`, `SUCCESS_CRITERIA.md`, `CHANGES_SUMMARY.md`, `M1.2_SUMMARY.md` (and the since-removed `docs/testing.md`) contain claims contradicted above (e.g. "Production build succeeds ✅", "Three.js canvas initializes ✅", "Playwright can open the application ✅"). They were not used as evidence. A notice was added at the top of `README.md`; `docs/testing.md` was removed (superseded by `TESTING_STRATEGY.md`).
