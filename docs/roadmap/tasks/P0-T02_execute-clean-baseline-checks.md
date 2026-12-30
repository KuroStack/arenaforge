# P0-T02 — Execute clean baseline checks

> **Copy this entire file into OpenCode/Codex/Claude/Cursor as the task instruction.**
> Scope: one task only. Do not start the next task.

## Objective
Run the repository’s documented install, typecheck, unit/integration tests, dev server/browser smoke check and production build from the current checkout.

## Repository context
ArenaForge is a deterministic 3D battle and cinematic-production project. Read root `AGENTS.md` plus the current `docs/IMPLEMENTATION_STATUS.md`, `docs/ARCHITECTURE.md`, and this milestone file before editing. Current source is authoritative. Verify all assumptions in the actual checkout; previous chats and milestone summaries are not implementation evidence.

## Required inspection
Inspect package manager lockfiles and scripts first; avoid modifying tracked files. Use clean install only when environment permits.

Inspect relevant callers, callees, types, tests and build configuration before editing. Identify actual current interfaces and adapt this task to the source; do not blindly create duplicate modules or assume a path exists.

## Deliverable
Produce exact command, exit-code and key-output evidence for each gate.

## Included scope
- Implement only the smallest set of changes required for this task.
- Add or update focused tests that demonstrate the required behaviour.
- Update relevant documentation/contracts only when necessary for this task.

## Explicit exclusions
Do not fix failures in this task. Do not add dependencies or change scripts.
- Do not silently expand scope or refactor unrelated modules.
- Do not start another task or milestone.

## Acceptance criteria
Every gate is PASS, FAIL or BLOCKED with exact reason. Browser startup and console/network behaviour are reported separately from HTTP 200. Build success requires the actual production build command to exit 0.

## TDD and implementation sequence
1. Inspect the current implementation and existing tests; report any mismatch between this prompt and the code before making assumptions.
2. Write/extend a meaningful test for the intended behaviour and confirm it fails for the expected reason (where practical).
3. Implement the smallest design that satisfies the behaviour and preserves architecture invariants.
4. Add boundary, invalid-input and failure-path tests relevant to the change.
5. Refactor only within this task; keep public contracts explicit and typed.
6. Review the final diff for unrelated changes, test weakening, nondeterminism and architectural boundary violations.

## Verification checklist
- [ ] Focused unit tests pass.
- [ ] Relevant integration tests pass.
- [ ] Playwright/browser tests pass when browser behaviour is relevant and the suite is configured; otherwise report BLOCKED with reason.
- [ ] Full regression suite passes.
- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run build` passes.
- [ ] Determinism/architecture checks pass when simulation or boundary contracts are affected.
- [ ] No existing tests were deleted, skipped, weakened or made tautological.
- [ ] No unrelated files or behaviour changed.

Task-specific test focus: Run existing tests exactly as configured; do not claim Playwright passed if no Playwright config/specs exist.

Use the actual commands defined by the current `package.json`; do not assume scripts are correctly wired. If a required gate is unavailable, mark it BLOCKED, never PASS. Do not claim success without actual command output and exit status.

## Constraints
- Preserve TypeScript strictness; avoid `any` in new code.
- Simulation must remain independent of rendering/browser/DOM/wall-clock APIs.
- Player and AI actions must use the same command/validation/execution boundary.
- Rendering/animation is presentation-only.
- Never delete or weaken tests to make a task pass.
- Do not add dependencies unless this task explicitly requires them and the reason is documented.

## Final report — exactly once
Maximum 200 words. Report only this task:
- Files changed.
- Behaviour delivered.
- Tests/commands executed and exact results.
- Typecheck and production build status.
- Blocked checks and reasons.
- Remaining limitations.

Do not repeat prior milestone summaries. Do not produce a project-wide recap. Do not propose or start the next task. **Stop immediately after this single report.**
