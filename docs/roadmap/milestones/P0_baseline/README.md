# P0 — Repository Baseline and Engineering Health

**Outcome:** Establish an accurate, runnable, evidence-backed starting point before feature work.

## Task checklist

- [ ] [P0-T01 — Reconcile documentation with source](../../tasks/P0-T01_reconcile-documentation-with-source.md): Inspect every source and documentation area; identify contradictions, stale milestone claims, missing modules and unsupported completion claims.
- [ ] [P0-T02 — Execute clean baseline checks](../../tasks/P0-T02_execute-clean-baseline-checks.md): Run the repository’s documented install, typecheck, unit/integration tests, dev server/browser smoke check and production build from the current checkout.
- [ ] [P0-T03 — Audit test quality and coverage](../../tasks/P0-T03_audit-test-quality-and-coverage.md): Assess whether existing tests verify product behavior rather than only asserting constants, defined values or tautologies.
- [ ] [P0-T04 — Repair baseline build and runtime blockers](../../tasks/P0-T04_repair-baseline-build-and-runtime-blockers.md): Repair the concrete TypeScript/build/runtime defects established by P0-T02, one tightly scoped defect group at a time.
- [ ] [P0-T05 — Select and document rendering architecture](../../tasks/P0-T05_select-and-document-rendering-architecture.md): Evaluate imperative Three.js versus React Three Fiber for the intended simulation-first architecture.
- [ ] [P0-T06 — Establish engineering quality gates and CI](../../tasks/P0-T06_establish-engineering-quality-gates-and-ci.md): Define consistent local/CI checks for formatting/linting, typecheck, unit, integration, browser E2E, full regression and build.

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
