# P1 — Deterministic Simulation Foundation

**Outcome:** Build a robust, headless deterministic simulation engine that can be tested independently of presentation.

## Task checklist

- [ ] [P1-T01 — Define domain state and snapshot ownership](../../tasks/P1-T01_define-domain-state-and-snapshot-ownership.md): Define canonical battle domain state, entity identity, state ownership and immutable read snapshots.
- [ ] [P1-T02 — Implement integer-tick fixed-step clock](../../tasks/P1-T02_implement-integer-tick-fixed-step-clock.md): Make integer simulation ticks authoritative and define accumulator, catch-up and backlog semantics.
- [ ] [P1-T03 — Harden seeded RNG and persistence](../../tasks/P1-T03_harden-seeded-rng-and-persistence.md): Make seeded random generation reproducible, normalized and save/restore safe.
- [ ] [P1-T04 — Implement deterministic command queue](../../tasks/P1-T04_implement-deterministic-command-queue.md): Introduce a typed queue for player/AI commands with deterministic ordering and tick assignment.
- [ ] [P1-T05 — Define arena configuration and spatial conventions](../../tasks/P1-T05_define-arena-configuration-and-spatial-conventions.md): Replace implicit hard-coded spatial assumptions with an explicit arena configuration contract.
- [ ] [P1-T06 — Implement deterministic character movement](../../tasks/P1-T06_implement-deterministic-character-movement.md): Implement movement driven by simulation commands/intents and character movement parameters.
- [ ] [P1-T07 — Implement full versioned state serialization](../../tasks/P1-T07_implement-full-versioned-state-serialization.md): Create typed serialization for the complete authoritative battle state and restore path.
- [ ] [P1-T08 — Implement deterministic replay](../../tasks/P1-T08_implement-deterministic-replay.md): Record seed/config/commands and replay them to reproduce a match.
- [ ] [P1-T09 — Add canonical state hashing and determinism suite](../../tasks/P1-T09_add-canonical-state-hashing-and-determinism-suite.md): Define canonical state representation and hashing to detect divergence.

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
