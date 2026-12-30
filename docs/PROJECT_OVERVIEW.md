# ArenaForge — Project Overview

> Audit date: 2026-12-30. Evidence base: the repository source only (no prior milestone summaries). Status vocabulary: **Implemented / Partial / Planned / Experimental / Missing**. See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for file-level evidence.

## 1. Product purpose (vision — context, not proof)

ArenaForge is intended to become a game and cinematic production platform: a deterministic 3D battle simulation with player- and AI-controlled characters, an extensible combat/action system, a reusable arena, real-time browser play, later character models/animation/cinematics, a Blender-based production pipeline, and possibly AI-generated characters/environments/scenarios. Characters are meant to use abilities inspired by notable scientists, mathematicians and inventors.

**None of the above beyond a small deterministic-simulation skeleton exists in the repository today.**

## 2. What actually exists (audit result)

| Area | Status |
|---|---|
| Headless simulation skeleton (`src/simulation/`): `Character`, `BattleState`, `BattleEngine`, `SimulationClock`, `MovementSystem`, `CharacterFactory` | **Partial** — compiles in isolation, unit-tested, but no gameplay |
| Seeded RNG (LCG in `SimulationClock`) | **Partial** — implemented, save/restore works, **never consumed by the engine** |
| Movement | **Partial** — arena clamping only; movement itself is a no-op (`MovementSystem.ts:11-22`) |
| Combat, actions, cooldowns, energy, hit detection, damage pipeline | **Missing** (only `Character.takeDamage`, never called by the engine) |
| Player input / command queue | **Missing** |
| AI | **Missing** |
| Battle lifecycle (victory/defeat/restart) | **Missing** (`reset()` clears characters; no outcome logic) |
| Renderer / arena / characters / camera / VFX | **Missing** (no Three.js scene code; only a bare R3F `<Canvas>` in `src/main.tsx`) |
| Browser app | **Broken** — crashes at runtime (see §5) |
| Playwright E2E | **Missing** — `playwright` dependency installed; no config, no tests, `npm run test:e2e` exits 1 |
| Blender pipeline, AI generation | **Planned** only (no code, no stubs) |
| Rapier physics | **Experimental/unused** — dependency installed; not imported anywhere in `src/` |

## 3. Technology stack (from `package.json`, installed versions from `npm ls`)

TypeScript 5.9.3 (`strict`), Vite 5.4.21, React 18.3.1, three 0.164.1, @react-three/fiber 8.18.0, @react-three/drei 9.122.0 (unused), @react-three/rapier 1.5.0 (unused), Vitest 1.6.1, Playwright 1.66.1 (unused). No ESLint, no jsdom/testing-library (although `src/test/setup.ts` imports `@testing-library/jest-dom`, which is not installed; the file is not referenced by any config).

## 4. High-level system overview (actual)

```
index.html → src/main.tsx → <Canvas><App/></Canvas>      (browser; broken, shows nothing)

src/simulation/*  (headless, no imports from three/react/DOM)   ← exercised only by Vitest
  BattleEngine ─ owns ─ BattleState (Character[])
               ─ owns ─ SimulationClock (time + LCG RNG)
               ─ owns ─ MovementSystem (clamp only)
```

The browser entry point and the simulation are **not connected**: nothing in `src/main.tsx` or `src/App.tsx` imports `src/simulation`.

## 5. Maturity and limitations

- The repository is at "foundation" maturity: a typed, tested simulation data model, plus a non-working UI shell.
- Audit-time defects (build failure, runtime crash, frame-rate-dependent clock) were fixed afterwards; see [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) §0.
- The dev server starts (HTTP 200) but the page renders nothing: `App` renders DOM elements (`div/h1/p`) inside R3F `<Canvas>`, which throws (Playwright console: "The above error occurred in the <h1> component", then "THREE.WebGLRenderer: Context Lost").
- Simulation clock is **frame-rate dependent** (see [ARCHITECTURE.md](ARCHITECTURE.md) §Determinism).
- Roughly 17 of 57 tests assert nothing about repository behaviour ([TESTING_STRATEGY.md](TESTING_STRATEGY.md)).
- Pre-existing documents `README.md`, `SUCCESS_CRITERIA.md`, `CHANGES_SUMMARY.md`, `M1.2_SUMMARY.md` make claims (e.g. "Three.js canvas initializes ✅", "Production build succeeds ✅") that the audit **contradicts**. Treat them as untrusted history.

## 6. Where to read next

[ARCHITECTURE.md](ARCHITECTURE.md) · [REQUIREMENTS.md](REQUIREMENTS.md) · [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) · [GAMEPLAY_SPECIFICATION.md](GAMEPLAY_SPECIFICATION.md) · [TESTING_STRATEGY.md](TESTING_STRATEGY.md) · [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md) · [REVIEW_GUIDELINES.md](REVIEW_GUIDELINES.md) · root [AGENTS.md](../AGENTS.md)

## 7. Intended outcomes and product boundaries (target, not implemented)

Three outcomes: (1) learn/build robust simulation and AI systems through real implementation; (2) produce playable battles and cinematic videos from reusable assets/environments; (3) a sustainable product with publishing, analytics and validated monetization.

Intended boundaries: **simulation runtime** (authoritative deterministic state) · **client/presentation** (UI, renderer, camera, VFX, input adapters) · **asset pipeline** (import, validation, rigging) · **cinematic pipeline** (scripts, timelines, shot plans, render jobs, QC) · **AI orchestration** (constrained model-assisted workflows; no authority over simulation state) · **publishing/business** (export, analytics, access control, monetization — only after product and privacy decisions). Roadmap: [roadmap/MASTER_ROADMAP.md](roadmap/MASTER_ROADMAP.md).
