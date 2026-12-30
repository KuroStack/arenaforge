# P8 — AI-Assisted Creation and Advanced Intelligence

**Outcome:** Add AI capabilities with measurable quality, safe constraints, reproducibility and fallback paths.

## Task checklist

- [ ] [P8-T01 — Define model-provider abstraction](../../tasks/P8-T01_define-model-provider-abstraction.md): Define a provider-agnostic interface for local and remote models.
- [ ] [P8-T02 — Implement constrained script breakdown AI](../../tasks/P8-T02_implement-constrained-script-breakdown-ai.md): Use an LLM to assist with script parsing into validated scene structures.
- [ ] [P8-T03 — Generate asset prompts and provenance](../../tasks/P8-T03_generate-asset-prompts-and-provenance.md): Create prompts/metadata for character/environment asset generation.
- [ ] [P8-T04 — Evaluate advanced tactical planning](../../tasks/P8-T04_evaluate-advanced-tactical-planning.md): Compare candidate planning/search approaches against rule-based AI baseline.
- [ ] [P8-T05 — Build self-play and tournament harness](../../tasks/P8-T05_build-self-play-and-tournament-harness.md): Run batches of AI matches and aggregate outcomes reproducibly.
- [ ] [P8-T06 — Assess reinforcement learning readiness](../../tasks/P8-T06_assess-reinforcement-learning-readiness.md): Determine whether RL is justified and define prerequisites before implementation.
- [ ] [P8-T07 — Build AI evaluation and regression governance](../../tasks/P8-T07_build-ai-evaluation-and-regression-governance.md): Create evaluation sets for quality, latency, cost, schema correctness and regression.
- [ ] [P8-T08 — Enforce command boundary for AI actions](../../tasks/P8-T08_enforce-command-boundary-for-ai-actions.md): Ensure all AI-generated gameplay actions become validated simulation commands.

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
