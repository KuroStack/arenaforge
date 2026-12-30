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

## Open decisions register (forward-looking)

Not decided yet; each needs a record (context, options, evidence, trade-offs, consequences, owner/date, revisit trigger) before the related work starts.

| ID | Open decision | Current evidence | Revisit trigger |
|---|---|---|---|
| TD-101 | Imperative Three.js vs R3F — **DECIDED (R3F), see Decision records** | `App.tsx` uses R3F | P4-T10 profiling |
| TD-102 | Clock backlog policy (cap-and-drop / preserve / slow) | accumulator+tick counter exist, unbounded catch-up loop in `SimulationClock.advance` | before gameplay timing is fixed |
| TD-103 | PRNG algorithm/state format (see TD-6) | LCG in clock | before RNG used by gameplay |
| TD-104 | State ownership / snapshot model (see TD-7) | mutable classes, live accessors | before renderer/replay |
| TD-105 | Coordinate system and units | x/z implicit, arena ±10 | before world/asset pipeline |
| TD-106 | Physics/collision (see TD-4) | Rapier dep unused | before collision-heavy gameplay |
| TD-107 | Asset format and rig contract | GLB/GLTF proposed | before production assets |
| TD-108 | Blender backend interface | intended | before cinematic rendering |
| TD-109 | Model provider interface (local Ollama / external) | intended | before model-assisted workflows |

## Decision records

### TD-101 (decided, P0-T05): Rendering approach — keep React Three Fiber, simulation stays outside React

- **Context:** `App.tsx` already uses R3F; E2E (`startup.e2e.ts`) proves it renders real pixels. Simulation is headless and must stay authoritative.
- **Decision:** Keep R3F for the scene graph and DOM for HUD. React/R3F is a *consumer only*:
  1. The simulation runs in a driver module outside React (fixed-step via `BattleEngine.advanceSimulation(frameDelta)`); R3F's `useFrame` only supplies the frame delta and reads `engine.getSnapshot()`.
  2. Renderer components receive read-only, frozen `BattleSnapshot`s (see P1-T01); they never receive `Character`/`BattleState` objects.
  3. HUD/overlays are DOM siblings of `<Canvas>` (DOM inside `<Canvas>` crashes — defect D-2).
  4. Input is translated to commands (P3) and never mutates state directly.
- **Criteria:** integration cost (already integrated), testability (Playwright pixel test works; snapshot components testable without WebGL), animation needs (drei/three `AnimationMixer` usable via R3F), performance (R3F overhead small for 2-character scenes; revisit at P4-T10).
- **Trade-offs:** React reconciler overhead and temptation to hold sim state in React state; mitigated by rule 1–2. 
- **Rejected:** imperative three.js (more boilerplate for HUD/lifecycle, no current benefit); Rapier physics (non-deterministic risk, see TD-4).
- **Migration implication:** none now; a `RendererAdapter` interface (P4-T01) keeps the swap possible.
- **Revisit when:** P4-T10 profiling shows frame-budget issues attributable to R3F.
