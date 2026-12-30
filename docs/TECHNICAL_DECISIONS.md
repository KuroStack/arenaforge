# ArenaForge — Technical Decisions

Rationale is recorded only where repository evidence supports it. "Undocumented" = no recorded reason.

| # | Decision | Context / evidence | Reasoning | Advantages | Trade-offs | Alternatives | Revisit? |
|---|---|---|---|---|---|---|---|
| TD-1 | Separate headless `src/simulation/` from UI | Directory layout; no UI imports in simulation; stated in old `docs/architecture.md` "Separation of Concerns" | Stated: sim independent of Three.js | Testable in Node; enables determinism/replay | Not yet enforced by tooling; UI doesn't consume it yet | Enforce via lint rule / separate package | No — keep; add enforcement |
| TD-2 | TypeScript `strict` + `noUnused*` | `tsconfig.json:17-21` | Undocumented | Catches defects (it's what currently fails the build) | Template leftovers now break build | — | No |
| TD-3 | Vite + React 18 + R3F for browser | `package.json`, `main.tsx` | Undocumented (default template choice) | Fast dev loop | R3F children must be three objects, DOM UI must sit outside `<Canvas>` (current crash). Declarative R3F can pull sim logic into React if not careful | Plain three.js render loop reading sim snapshots | Yes — decide R3F vs imperative three.js |
| TD-4 | Rapier physics dependency | `@react-three/rapier` in deps, never imported | Undocumented | — | Physics engines are hard to make bit-deterministic across platforms; conflicts with custom deterministic sim | Custom 2D (x,z) kinematics (what exists) | **Yes** — remove or justify |
| TD-5 | Fixed 1/60 s step with accumulator | `SimulationClock.ts:4,14-24` | Undocumented | Standard fixed-timestep pattern | Engine bypasses accumulator (defect D-1) | Integer tick counter | **Yes** — fix |
| TD-6 | In-house LCG PRNG on the clock | `SimulationClock.ts:49-54` | Undocumented | Seedable, serializable state (one number) | Low-quality LCG; couples RNG to clock; no consumers | mulberry32/xorshift, separate `Rng` class | Yes |
| TD-7 | OO mutable entities with getter/setter API and `toJSON` | `Character.ts` | Undocumented | Simple | Aliasing, untyped `any` JSON, hard snapshots | Plain-data state + pure update functions | Yes |
| TD-8 | Fixed 2-character battle | `BattleEngine.ts:19` comment "as required" | Stated requirement, source unknown | Simple | Blocks teams/extensibility | N-character config | Yes |
| TD-9 | Arena as hard-coded ±10 square | `MovementSystem.ts:4-9` | Undocumented | Simple | Not configurable/reusable | Arena config object | Yes |
| TD-10 | Vitest for unit+integration; Playwright planned for E2E | `package.json` | Stated in old docs | Fast, Vite-native | Playwright not wired; `test:e2e` miswired to Vitest | Wire `@playwright/test` | Yes |
| TD-11 | Tests live in `src/tests/` | layout | Undocumented | Co-located with src build graph | `tsc` includes tests, so test typing errors break build | Separate `tsconfig.test.json` | Optional |
