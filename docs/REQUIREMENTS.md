# ArenaForge — Requirements Specification

Status values: **Implemented**, **Partial**, **Missing**, **Planned** (future vision, not yet scheduled), **Defect** (implemented but incorrect). "Evidence" cites source/tests that exist; `—` means none. IDs are stable; never reuse them.

## Simulation (SIM)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| SIM-001 | Simulation runs headless with no Three/React/DOM imports | Implemented | grep of `src/simulation` clean; `integration/simulation.test.ts:45-56` (weak) | `src/simulation` imports nothing from `three`, `react*`, DOM globals; enforced by an automated check |
| SIM-002 | Battle initialises with exactly 2 characters | Implemented | `BattleEngine.ts:17-25`; `battleengine.test.ts:24-32` | Any other count throws; initial state matches input |
| SIM-003 | Fixed 60 Hz timestep decoupled from frame delta | Implemented (fixed post-audit; `BattleEngine.ts` advanceSimulation, test `integration/simulation.test.ts` 'Frame-rate independence') | `BattleEngine.ts:29-35`; probe: 1000×0.001s → 16.67 s | Same total elapsed `dt` split into any frame pattern yields identical sim time and state |
| SIM-004 | Advancing before init is rejected or defined | Missing | probe: no throw | Defined behaviour with test |
| SIM-005 | Engine can run N ticks and expose full serializable state | Missing | only `Character.toJSON` | `BattleEngine` snapshot incl. clock, RNG, characters; round-trip test |
| SIM-006 | Replay from seed + command log reproduces final state | Missing | — | Hash of final state equal across runs |

## Combat (COMBAT)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| COMBAT-001 | Action registry (basic attack, abilities) | Missing | — | Actions registered by id; unknown id rejected |
| COMBAT-002 | Action validation separate from execution | Missing | — | Validator returns accept/reject with reason; executor never runs on reject |
| COMBAT-003 | Energy and cooldowns | Missing | — | Costs deducted; cooldown ticks deterministic |
| COMBAT-004 | Hit detection by range/facing | Missing | `attackRange` stored (`Character.ts:9`), unused | Hit iff target within range per documented rule |
| COMBAT-005 | Damage application and death | Partial | `Character.takeDamage`/`setHealth` clamps 0..max (`Character.ts:92-105`); `character.test.ts:16-26` | Engine-driven damage reduces health; death sets `alive=false`; dead characters excluded |
| COMBAT-006 | Scientist/inventor-inspired abilities | Planned | — | Defined per ability spec when designed |

## Character behaviour (CHAR)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| CHAR-001 | Character state model (id, pos, rot, health, stats) | Implemented | `Character.ts`; `character.test.ts` | Constructor defaults and getters tested |
| CHAR-002 | Character serialisation round-trip | Implemented post-audit (typed `CharacterData`; full-field test in `snapshot.test.ts`) | `Character.ts:108-139`; `character.test.ts:41-72` (doesn't assert alive/action/stats after round-trip; `toJSON` returns `any`) | Full-field equality after round-trip; typed DTO |
| CHAR-003 | Character moves with velocity/speed | Missing | `MovementSystem.ts:11-22` is a no-op | Position changes at `movementSpeed*dt` along input/AI direction |
| CHAR-004 | Facing/rotation updates | Missing | setter only | Rotation follows movement/target |
| CHAR-005 | Distinct character models/animations | Planned | — | — |

## AI

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| AI-001 | AI chooses actions each tick | Missing | — | Deterministic given state+seed |
| AI-002 | AI emits commands through the same validation pipeline as players | Missing | — | No direct state mutation by AI |
| AI-003 | AI-generated characters/scenarios | Planned | — | — |

## Input

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| INPUT-001 | Keyboard/mouse mapped to commands | Missing | — | Key → command → queue |
| INPUT-002 | Command queue consumed at fixed tick | Missing | — | Commands applied in deterministic order |

## Rendering (RENDER)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| RENDER-001 | App starts and renders a 3D canvas without console errors | Partial (fixed post-audit: placeholder cube renders, console clean, ad hoc check only; no automated test) | `main.tsx:8-10` + `App.tsx:16-23` (DOM in `<Canvas>`); Playwright console shows React error + WebGL context lost | Page loads, canvas present, zero console errors, screenshot shows non-blank scene |
| RENDER-002 | Characters rendered from sim state | Missing | — | Positions match snapshot |
| RENDER-003 | Camera, animation, VFX | Missing | — | — |
| RENDER-004 | Renderer cannot mutate simulation | Unverifiable | no renderer | Renderer receives read-only snapshots |
| RENDER-005 | Cinematic rendering / Blender pipeline | Planned | — | — |

## Arena

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| ARENA-001 | Square bounds ±10 on x,z clamp characters | Implemented | `MovementSystem.ts:4-9,24-35`; `movementsystem.test.ts:12-48`; applied each tick `BattleEngine.ts:45` | Out-of-bounds never persists after a tick |
| ARENA-002 | Arena geometry/obstacles/visuals | Missing | — | — |
| ARENA-003 | Bounds configurable (not hard-coded) | Missing | `readonly ARENA_BOUNDS` | Injected config |

## Game lifecycle (LIFE)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| LIFE-001 | Start/init battle | Partial | `BattleEngine.initializeBattle` | See SIM-002 |
| LIFE-002 | Victory/defeat detection | Missing | — | Battle ends when one side has no living characters; outcome exposed |
| LIFE-003 | Restart reproduces initial state | Missing | `reset()` empties characters (`BattleEngine.ts:58-61`) | Restart ⇒ state hash equals initial |
| LIFE-004 | Simulation stops after outcome | Missing | — | Ticks after end are no-ops |

## Performance (PERF)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| PERF-001 | 60 FPS rendering target | Unverifiable | no renderer | Measured frame time budget documented |
| PERF-002 | Sim step cost budget | Unverifiable | no benchmark | Benchmark in CI |

## Determinism (DET)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| DET-001 | Seeded PRNG with save/restore | Partial | `SimulationClock.ts:49-71`; `determinism.test.ts:27-47` (only checks restore returns saved value) | Known-sequence test; restore replays identical outputs |
| DET-002 | Same seed + inputs ⇒ identical state | Partial/untested | tests compare only `clock.getTime()` (`determinism.test.ts:22`); no randomness or state consumed | Deep-equal of full state after N ticks |
| DET-003 | Engine consumes RNG for gameplay | Missing | `nextRandom` has no callers | At least one consumer under test |
| DET-004 | Frame-rate independence | Implemented (see SIM-003) | see SIM-003 | See SIM-003 |
| DET-005 | Seed normalised to uint32; no float drift | Implemented (`SeededRng.ts`, integer ticks; `seededrng.test.ts`) | `SimulationClock.ts:10-11`, `:19-21` | Integer tick counter |

## Testing (TEST)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| TEST-001 | Unit tests run via `npm run test:unit` | Implemented | 57 tests pass | exit 0 |
| TEST-002 | Tests assert real behaviour | Partial | ~17 tautological/placeholder tests | No `expect(true)`; each test can fail |
| TEST-003 | Integration tests across clock/engine/commands/AI/renderer | Missing | only engine+factory smoke | Per [TESTING_STRATEGY.md](TESTING_STRATEGY.md) |
| TEST-004 | Playwright E2E | Partial (post-audit: startup/canvas specs only) | `playwright.config.ts`, `src/tests/e2e/startup.e2e.ts` | Config + specs for startup, controls, restart |
| TEST-005 | Type-check and build pass | Implemented (post-audit: tsc and build exit 0) | — | `npm run build` exit 0 |
| TEST-006 | Lint | Missing | no ESLint | Configured and passing |

## Extensibility (EXT)

| ID | Description | Status | Evidence | Acceptance criteria |
|---|---|---|---|---|
| EXT-001 | Add new action without engine edits | Missing | no registry | Registry plugin test |
| EXT-002 | Add new character archetype via data | Missing | factory hard-codes defaults | Data-driven definitions |
| EXT-003 | Support >2 characters | Missing | hard `length !== 2` (`BattleEngine.ts:19`) | Configurable teams |
| EXT-004 | Blender asset pipeline / AI generation | Planned | — | — |

## Target requirement catalogue (roadmap IDs; no status claimed)

These come from the roadmap pack and are **targets**. Status is tracked per task in `roadmap/`; none is claimed complete unless the tables above say so. IDs are distinct from the IDs above.

- **Engineering/simulation:** ENG-001 clean checkout installs, typechecks, tests, builds · SIM-101 (see SIM-001) · SIM-102 fixed integer-tick clock independent of frame partitioning · SIM-103 seeded RNG reproducible incl. save/restore · SIM-104 commands ordered and consumed deterministically at tick boundaries · SIM-105 deterministic movement respecting arena · SIM-106 full battle state serializable/restorable · SIM-107 replay from config+seed+commands reproduces final state hash
- **Combat/lifecycle:** COM-001 typed action registry · COM-002 tick-based exactly-once action lifecycle · COM-003 execution-time validator, no mutation on reject · COM-004 deterministic hit detection/targeting · COM-005 idempotent bounded damage/mitigation/death · COM-006 deterministic serializable outcomes and restart · COM-007 ordered immutable battle event stream
- **Player/AI:** INPUT-101 device input → normalized commands · INPUT-102 player and AI share execution-time validation · AI-101 deterministic baseline policy emitting commands only · AI-102 advanced policies evaluated against baseline · MATCH-001 explicit PvP/team ownership
- **Presentation/assets:** RENDER-101 render snapshots without mutating simulation · RENDER-102 HUD reflects authoritative state · RENDER-103 E2E checks real behaviour not canvas presence · ASSET-001 versioned manifest/rig contract · ASSET-002 incompatible assets fall back to placeholders · ANIM-001 event/state-driven presentation-only animation · WORLD-001 reproducible seeded world generation · WORLD-002 visual variants preserve gameplay layout
- **Cinematic/AI/release:** CINE-001 structured versioned script/scene/shot data · CINE-002 reproducible timelines · CINE-003 resumable render jobs with validated output · AI-103 schema-validated traceable model outputs with fallback · AI-104 models cannot mutate simulation · PUB-001 validated export profiles · ANALYTICS-001 privacy-controlled playback analytics · OPS-001 CI runs required gates · OPS-002 tested backup/restore/rollback
