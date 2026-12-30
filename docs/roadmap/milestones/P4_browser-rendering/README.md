# P4 — Browser Client and 3D Presentation

**Outcome:** Deliver an interactive browser experience with a clean simulation/rendering boundary.

## Task checklist

- [ ] [P4-T01 — Implement renderer adapter contract](../../tasks/P4-T01_implement-renderer-adapter-contract.md): Define the contract between simulation snapshots/events and presentation.
- [ ] [P4-T02 — Build arena scene and camera](../../tasks/P4-T02_build-arena-scene-and-camera.md): Create a reusable arena scene with lighting, camera framing and resize lifecycle.
- [ ] [P4-T03 — Render characters from simulation snapshots](../../tasks/P4-T03_render-characters-from-simulation-snapshots.md): Map canonical character state to render objects with presentation-only interpolation.
- [ ] [P4-T04 — Create readable placeholder character visuals](../../tasks/P4-T04_create-readable-placeholder-character-visuals.md): Build lightweight placeholder characters with clear orientation and state cues.
- [ ] [P4-T05 — Implement gameplay HUD and controls UI](../../tasks/P4-T05_implement-gameplay-hud-and-controls-ui.md): Provide readable health/resource/status and control hints for a live match.
- [ ] [P4-T06 — Add combat visual and audio event feedback](../../tasks/P4-T06_add-combat-visual-and-audio-event-feedback.md): Translate domain events into transient visual/audio feedback.
- [ ] [P4-T07 — Harden browser lifecycle and error states](../../tasks/P4-T07_harden-browser-lifecycle-and-error-states.md): Handle pause, visibility, resize, loading, failure and restart safely.
- [ ] [P4-T08 — Build Playwright end-to-end test suite](../../tasks/P4-T08_build-playwright-end-to-end-test-suite.md): Configure a real browser E2E pipeline for critical gameplay journeys.
- [ ] [P4-T09 — Add screenshot visual regression](../../tasks/P4-T09_add-screenshot-visual-regression.md): Add controlled screenshot comparisons for important visual states.
- [ ] [P4-T10 — Profile browser performance and stability](../../tasks/P4-T10_profile-browser-performance-and-stability.md): Measure and improve runtime frame time, memory and long-session behaviour.

## Milestone exit checklist

- [ ] Every task is individually accepted with evidence.
- [ ] All milestone-specific acceptance criteria are satisfied.
- [ ] Full regression, typecheck and production build pass.
- [ ] Applicable browser/Playwright checks pass or are explicitly BLOCKED.
- [ ] No P0/P1 finding remains unresolved without an explicit accepted-risk decision.
- [ ] Documentation and implementation status reflect the merged source.
- [ ] Independent review is completed for architecture/security/high-risk changes.

## Dependency gate

Do not start this milestone until predecessor exit criteria have been checked against the current repository, not historical completion claims.
