# P2 — Combat Domain and Battle Lifecycle

**Outcome:** Implement a complete deterministic combat ruleset and match lifecycle.

## Task checklist

- [ ] [P2-T01 — Define typed action model and registry](../../tasks/P2-T01_define-typed-action-model-and-registry.md): Define immutable action definitions and a registry for basic attacks and extensible abilities.
- [ ] [P2-T02 — Add character resources and status state](../../tasks/P2-T02_add-character-resources-and-status-state.md): Add health, energy/stamina, cooldown and status-effect runtime state with explicit invariants.
- [ ] [P2-T03 — Implement action lifecycle state machine](../../tasks/P2-T03_implement-action-lifecycle-state-machine.md): Implement startup, active, recovery and terminal/interrupted action phases on simulation ticks.
- [ ] [P2-T04 — Implement execution-time action validation](../../tasks/P2-T04_implement-execution-time-action-validation.md): Validate every action at the moment it is consumed, immediately before execution.
- [ ] [P2-T05 — Implement deterministic hit detection and targeting](../../tasks/P2-T05_implement-deterministic-hit-detection-and-targeting.md): Resolve action targets and hits under documented geometry/facing rules.
- [ ] [P2-T06 — Implement damage, mitigation and death resolution](../../tasks/P2-T06_implement-damage-mitigation-and-death-resolution.md): Apply deterministic damage/effects from validated action impacts.
- [ ] [P2-T07 — Implement defence, dodge and interruption](../../tasks/P2-T07_implement-defence-dodge-and-interruption.md): Add defence/evasion responses and action interruption rules.
- [ ] [P2-T08 — Implement battle outcomes, rounds and restart](../../tasks/P2-T08_implement-battle-outcomes-rounds-and-restart.md): Implement authoritative match state and terminal outcome transitions.
- [ ] [P2-T09 — Implement deterministic battle event stream](../../tasks/P2-T09_implement-deterministic-battle-event-stream.md): Expose ordered domain events for combat, state changes and match lifecycle.
- [ ] [P2-T10 — Complete combat adversarial regression coverage](../../tasks/P2-T10_complete-combat-adversarial-regression-coverage.md): Build a dedicated suite for combat boundary and compound scenarios.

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
