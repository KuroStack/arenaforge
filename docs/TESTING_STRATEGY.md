# ArenaForge — Testing Strategy

## 1. Commands (all verified at audit unless noted)

| Purpose | Command | Audit result |
|---|---|---|
| Everything under Vitest | `npx vitest run` (`npm test` starts watch mode) | PASS 57/57 |
| Unit | `npm run test:unit` (`vitest run src/tests/unit`) | not separately run; subset of above |
| Integration | `npm run test:integration` | not separately run; subset of above |
| E2E | `npm run test:e2e` | **FAIL**: "No test files found" — script runs *Vitest* on `src/tests/e2e` (does not exist); Playwright is not configured |
| Type-check | `npx tsc --noEmit` | **FAIL** 10 errors |
| Production build | `npm run build` | **FAIL** (tsc stage) |
| Dev server | `npm run dev` | starts; page crashes at runtime |
| Lint | — | not configured |
| Visual regression | — | not configured |

## 2. Conventions observed

- Location: `src/tests/unit/**`, `src/tests/integration/**`; simulation tests in `src/tests/unit/simulation/<module>.test.ts` (lower-case file names).
- Framework: Vitest with explicit imports (`describe/it/expect`); no globals, no jsdom, no setup file active (`src/test/setup.ts` is dead and imports an uninstalled package).
- Default Vitest environment (node): DOM-dependent tests cannot run today.
- Tests construct `Character`/`BattleEngine` directly. Prefer fresh `CharacterFactory.createDefaultCharacters()` **per engine** (existing tests wrongly share instances).

## 3. Known test-quality problems (must be fixed before relying on the suite)

See [IMPLEMENTATION_STATUS.md §4](IMPLEMENTATION_STATUS.md). ~17 tautological tests; determinism tests compare only clock time; no frame-rate-independence test; `nextRandom` untested.

## 4. Required test types going forward

1. **Unit** — one module in isolation; each test must be able to fail.
2. **Integration** (currently only smoke): clock↔engine, command→validation, execution→combat resolution, AI→engine, input→queue, simulation→renderer (snapshot contract).
3. **Determinism** — (a) same seed+commands ⇒ deep-equal full state and identical state hash after N ticks; (b) same elapsed time split into different frame deltas ⇒ identical state; (c) RNG known-sequence vector; (d) save/restore then continue ⇒ identical stream; (e) fresh object instances per run.
4. **Regression** — each fixed bug gets a test that fails on the old code.
5. **Browser E2E (Playwright)** — to be created: startup with zero console errors/failed requests, canvas non-blank (pixel or screenshot assertion, not mere `<canvas>` presence), movement, attack, AI, health change, victory/defeat, restart.
6. **Visual regression** — status: none; add screenshot baselines once rendering exists.

## 5. Minimum quality gates for any change

A change may be merged only if **all** hold (mark any unavailable gate explicitly as BLOCKED with the reason):

1. `npx tsc --noEmit` exit 0 (currently failing — fixing it is a prerequisite task, not a reason to skip the gate).
2. `npm run build` exit 0.
3. `npx vitest run` exit 0, no skipped/deleted/weakened tests.
4. New/changed behaviour has tests written first and shown to fail before the fix.
5. If simulation touched: determinism tests (§4.3) pass; `grep -rEn "from 'three'|from 'react|document\.|window\.|Math\.random|Date\.now|performance\.now" src/simulation` has no matches.
6. If UI/renderer touched: Playwright suite passes with zero console errors (once it exists).
7. Report per [AGENTS.md](../AGENTS.md).
