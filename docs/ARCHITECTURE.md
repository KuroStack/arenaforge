# ArenaForge — Architecture

> Sections marked **ACTUAL** describe code that exists and was traced. Sections marked **PROPOSED** are recommendations, not implementation. (This file replaces the older `docs/architecture.md`, which described directories — `combat/`, `ai/`, `renderer/`, … — that do not exist.)

## 1. ACTUAL — Component responsibilities

| Component | File | Responsibility (as coded) |
|---|---|---|
| `Character` | `src/simulation/Character.ts` | Mutable entity: id, name, 2D position (x,z), rotation, health, stats, `currentAction` string, `alive`; `toJSON`/`fromJSON` |
| `CharacterFactory` | `src/simulation/CharacterFactory.ts:4-16` | Builds a `Character` with default stats; `createDefaultCharacters()` → `char-1` at (-5,0), `char-2` at (5,0) |
| `BattleState` | `src/simulation/BattleState.ts` | Holds `Character[]` (by reference) + `gameStarted` flag |
| `SimulationClock` | `src/simulation/SimulationClock.ts` | Time/accumulator, fixed step 1/60, LCG RNG with save/restore |
| `MovementSystem` | `src/simulation/MovementSystem.ts` | `enforceArenaBoundaries` clamps to ±10 on x,z; `updateCharacterPosition` is a no-op |
| `BattleEngine` | `src/simulation/BattleEngine.ts` | Facade: init (exactly 2 characters), `advanceSimulation`, `reset`, RNG passthrough |
| `demo-simulation.ts` | `src/simulation/demo-simulation.ts` | Console script; not wired into any npm script; fails type-check (`process`) |
| `main.tsx` / `App.tsx` | `src/` | React entry; mounts `<Canvas><App/></Canvas>`; **no link to simulation** |
| `main.ts` | `src/main.ts` | **Orphan** Vite template; imports files that don't exist; not loaded by `index.html` but included by `tsc` |

## 2. ACTUAL — Dependency graph

```mermaid
graph TD
  index.html --> main.tsx --> App.tsx
  main.tsx --> R3F["@react-three/fiber Canvas"]
  subgraph simulation [src/simulation - no rendering imports]
    BattleEngine --> BattleState --> Character
    BattleEngine --> SimulationClock
    BattleEngine --> MovementSystem --> Character
    CharacterFactory --> Character
    demo-simulation --> BattleEngine
    demo-simulation --> CharacterFactory
  end
  tests["src/tests/**"] --> simulation
  tests --> three["three (import smoke only)"]
```

No edge exists between the UI subgraph and `simulation`. Verified by `grep -rEn "from 'three'|from 'react|document\.|window\." src/simulation` → no matches (architecture rule "simulation independent of rendering" **holds**, trivially, because there is no renderer).

## 3. ACTUAL — Battle execution sequence (only path that exists)

```mermaid
sequenceDiagram
  participant Caller as Test/Caller
  participant E as BattleEngine
  participant S as BattleState
  participant C as SimulationClock
  participant M as MovementSystem
  Caller->>E: initializeBattle([c1,c2])   (throws unless length==2)
  E->>S: setCharacters (by reference), gameStarted=true
  E->>C: reset()  (time=0, rngState=seed)
  loop each frame (caller-driven)
    Caller->>E: advanceSimulation(dt)
    E->>C: advance(1/60)   %% constant, dt ignored (BattleEngine.ts:32)
    E->>M: updateCharacterPosition(c, dt) %% no-op, for each alive c (:44)
    E->>M: enforceArenaBoundaries(c)      %% clamp (:45)
  end
```

Not present: command queue, action validation/execution, hit detection, damage, AI, win/lose check, event log, render sync.

## 4. Flows requested (all ACTUAL status)

- **Input → command:** does not exist.
- **AI → command:** does not exist.
- **Combat resolution:** does not exist (`Character.takeDamage` is callable but the engine never calls it; `attackRange`/`attackDamage` are unused data).
- **Simulation → rendering:** does not exist (UI never imports simulation).
- **State ownership:** `BattleEngine` owns `BattleState` and `SimulationClock`; `BattleState` holds *references* to caller-created `Character` objects (`BattleState.ts:8`) so the caller retains mutable aliasing access. `getState()`/`getCharacters()` expose the live mutable objects.

## 5. ACTUAL — Determinism architecture and defects

> **Update:** D-1 below was fixed post-audit (clock consumes real dt via accumulator, integer tick counter, engine runs one fixed step per tick). The table records the audit-time behaviour.

Verified by running `vite-node` probe (scratchpad, not committed):

| Scenario (simulating "1 second") | `clock.getTime()` |
|---|---|
| 60 calls × `advanceSimulation(1/60)` | 1.0000000000000013 |
| 30 calls × `advanceSimulation(1/30)` | 0.4999999999999999 |
| 1000 calls × `advanceSimulation(0.001)` | 16.67 |

Cause: `BattleEngine.advanceSimulation` always calls `clock.advance(1/60)` (`BattleEngine.ts:29-32`) — simulation time equals *call count / 60*, **not** elapsed time; yet `updateState` receives the raw `deltaTime` (`:35`). The accumulator in `SimulationClock.advance` therefore never does real accumulation work from the engine path. **Frame-rate independence is not achieved** (defect D-1).

Other determinism facts:
- Accumulated float time drifts (`time += 1/60`).
- RNG: LCG `(s*1664525+1013904223) % 2^32` (`SimulationClock.ts:52`); `nextRandom()` has **no callers** outside the class (grep) and no test calls it. Seed is not normalised to uint32 (`:10-11`). `reset()` restores state to seed (`:30`).
- No replay, snapshot or full-state serialization: only `Character.toJSON/fromJSON`; `BattleState`/clock accumulator are not serialized.
- No `Math.random`/`Date.now` use in `src/simulation` (grep) — good.

## 6. Rule-by-rule architecture check

| Rule | Result | Evidence |
|---|---|---|
| Simulation has no Three/React/DOM deps | **Holds** | grep above |
| Rendering consumes sim state, doesn't control it | **Unverifiable** (no renderer) | — |
| AI via command/validation pipeline | **N/A** (neither exists) | — |
| Validation vs execution separated | **N/A** | — |
| Lifecycle/restart consistent | **Violated** | `BattleEngine.reset()` (`:58-61`) empties characters and clears `gameStarted`; no re-init/seed-restart path; `advanceSimulation` before init does not throw and advances the clock (probe) |
| Time source consistent | **Violated** | `BattleEngine.ts:32` vs `:35` |
| Entity encapsulation | **Weak** | live references exposed (`BattleState.ts:12-14`); tests share one `Character` instance across two engines (`determinism.test.ts:14-15`, `integration/simulation.test.ts:34-35`) |
| Build-clean TypeScript | **Violated** | `tsc` 10 errors |

## 7. PROPOSED future architecture (not implemented)

Target dependency direction (supersedes the smaller diagram below; both are proposals):

```mermaid
graph TD
  Input[Keyboard / Controller] --> Adapters[Command Adapters]
  Policy[AI Policy] --> Adapters
  Adapters --> Queue[Deterministic Command Queue]
  Clock[Fixed Tick + Seeded RNG] --> Engine[Simulation Engine]
  Queue --> Engine
  Engine --> State[Authoritative Battle State]
  State --> Snapshots[Read-only Snapshots / Events]
  Snapshots --> Renderer[Three.js Presentation]
  Snapshots --> HUD[DOM UI]
  Snapshots --> Replay[Replay / Event Log]
  Snapshots --> Cinematic[Cinematic Timeline]
  Assets[Asset Pipeline] --> Renderer
  Assets --> Blender[Optional Blender Backend]
```

**Target invariants:** (1) simulation is the only authority for gameplay state; (2) commands are the only external mutation request and are **re-validated at execution time**; (3) fixed ticks independent of frame rate; (4) rendering/animation cannot change hit results or timing; (5) AI emits commands, never state changes; (6) replays carry enough versioned data to reproduce results; (7) Blender and model providers are optional production services, never runtime dependencies of the headless simulation.

**Decisions that must be made explicit:** imperative Three.js vs R3F; character/team ownership and entity identity; clock catch-up/backlog policy; RNG algorithm and state format; arena units/coordinates/collision; snapshot mutability and serialization versioning; asset manifest/GLB conventions/rig profiles; cinematic timebase and render backend interface. See [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md).

Smaller sketch:

```mermaid
graph LR
  Input[Input adapters] --> CQ[Command queue]
  AI[AI policy] --> CQ
  CQ --> V[Action validator] --> X[Action executor] --> R[Combat resolver] --> St[(Battle state)]
  Clock[Fixed-step clock + seeded RNG] --> Tick[Tick loop]
  Tick --> CQ
  St --> Snap[Immutable snapshot] --> Render[Three.js renderer]
  St --> Replay[Replay log]
```

Principles to keep: single tick function, commands as the only mutation entry, snapshots to renderer, renderer never mutates sim. Blender/AI-generation pipelines would sit outside the runtime as asset producers.
