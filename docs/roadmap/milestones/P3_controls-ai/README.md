# P3 — Player Controls and Playable AI

**Outcome:** Support playable player-vs-AI, player-vs-player and team battles through one command pipeline.

## Task checklist

- [ ] [P3-T01 — Define player command schema](../../tasks/P3-T01_define-player-command-schema.md): Define normalized player intent/action commands independent of keyboard devices.
- [ ] [P3-T02 — Implement keyboard/controller adapter](../../tasks/P3-T02_implement-keyboard-controller-adapter.md): Translate supported user inputs into normalized commands and manage input lifecycle.
- [ ] [P3-T03 — Revalidate commands at tick execution](../../tasks/P3-T03_revalidate-commands-at-tick-execution.md): Ensure commands are checked against current authoritative state when consumed.
- [ ] [P3-T04 — Implement deterministic rule-based opponent](../../tasks/P3-T04_implement-deterministic-rule-based-opponent.md): Implement a baseline policy that observes state and emits at most one legal command per decision tick.
- [ ] [P3-T05 — Implement tactical priorities and repositioning](../../tasks/P3-T05_implement-tactical-priorities-and-repositioning.md): Improve AI decision ordering for survival, evasion, attack selection and positioning.
- [ ] [P3-T06 — Implement team/player ownership configuration](../../tasks/P3-T06_implement-team-player-ownership-configuration.md): Support configurable participant ownership and team relationships.
- [ ] [P3-T07 — Implement player-facing match lifecycle](../../tasks/P3-T07_implement-player-facing-match-lifecycle.md): Connect pause/resume/restart and match settings to the domain and UI boundaries.
- [ ] [P3-T08 — Add AI/player scenario regression suite](../../tasks/P3-T08_add-ai-player-scenario-regression-suite.md): Create repeatable scenarios for player and AI combinations.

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
