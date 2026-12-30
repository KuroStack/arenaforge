# Roadmap status (evidence-based)

Task prompts in `tasks/` are intentionally unchanged (they are reusable instructions). Status lives here. A task is **Done** only with evidence from the commands listed; verified 2026-12-30 on this checkout (`npm run check`: typecheck, 90 Vitest tests, 2 Playwright tests, production build — all exit 0).

## Roadmap review notes
- Prompts are consistent and well-scoped; dependency order inside P0/P1 is sound (T01 state ownership → T02 clock → T03 RNG → T04 queue → T05 arena → T06 movement → T07/T08/T09).
- Several prompts presume the audit-time defects (P0-T04 build/runtime repair, P1-T02 integer ticks, P4-T08 "build Playwright suite"). Those were fixed/started outside the task flow; treat the prompt's *acceptance criteria* as the bar, and the rows below as the delta.
- **Lint is BLOCKED** (P0-T06): no ESLint/Prettier installed; adding them is a new-dependency decision for the owner.
- CI workflow exists (`.github/workflows/ci.yml`) but has **not been executed on GitHub** — unverified until a run exists.

## P0
| Task | Status | Evidence |
|---|---|---|
| P0-T01 reconcile docs | Done | `docs/` audit set, `docs/IMPLEMENTATION_STATUS.md` |
| P0-T02 baseline checks | Done (local; no clean-clone `npm ci` run, only `npm ci --dry-run`) | `docs/IMPLEMENTATION_STATUS.md` §2 |
| P0-T03 test-quality audit | Done as report; **test rewrite not done** (≈17 tautological tests remain) | `IMPLEMENTATION_STATUS.md` §4 |
| P0-T04 repair build/runtime | Done | tsc/build exit 0; `startup.e2e.ts` |
| P0-T05 rendering decision | Done | `docs/TECHNICAL_DECISIONS.md` TD-101 |
| P0-T06 gates and CI | Partial — scripts + CI file added; lint BLOCKED; CI unrun | `package.json` (`typecheck`, `test:all`, `check`), `.github/workflows/ci.yml` |

## P1
| Task | Status | Evidence |
|---|---|---|
| P1-T01 state ownership/snapshots | Done | `BattleState.getSnapshot` (deep-frozen), `BattleEngine.getSnapshot`, state copies on `setCharacters`, typed `CharacterData`; `snapshot.test.ts` |
| P1-T02 integer-tick clock | Done | integer `ticks`, `RangeError` on NaN/±Inf/negative, cap-and-drop (default 10), `clockpolicy.test.ts` |
| P1-T03 seeded RNG | Done | `SeededRng.ts` contract, known-answer vectors from independent BigInt calc, `seededrng.test.ts`. Engine still does not *consume* RNG (no gameplay yet) |
| P1-T04 … P1-T09 | Not started | — |
| P2–P10 | Not started | P4-T08 partially pre-seeded by `startup.e2e.ts` |

Changed existing tests (disclosed): `battlestate.test.ts` asserted `toBe(character1)` (aliasing); now asserts private copies with equal data. `battleengine.test.ts` / `integration/simulation.test.ts` use dt 0.02 instead of 0.016 (below one step).
