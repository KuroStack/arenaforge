# ArenaForge — Independent Review Guidelines

## Ground rules

1. **Read the source, not the docs.** Every claim in `docs/` and `AGENTS.md` must be re-verified against code. Where docs and code disagree, code wins; report the doc error.
2. **Verify implementation claims** by tracing real call paths (caller → callee) and running the code. A passing test is not proof a feature works; check what it asserts.
3. **Do not modify the repository** during an initial review. Output is a findings report only.
4. **No speculation.** Every finding needs evidence. If you cannot reproduce or cite it, mark it "unverified" or omit it.
5. Run the quality gates in [TESTING_STRATEGY.md §5](TESTING_STRATEGY.md) and report exact commands, exit codes and key output. Mark unavailable checks as BLOCKED with the reason.

## What to examine

- Correctness (time handling, RNG, state transitions, boundary conditions).
- Security (dependency risks, any future network/asset/file loading, untrusted JSON via `Character.fromJSON` which currently trusts all fields).
- Architecture: simulation isolation, command/validation pipeline (once present), renderer read-only access, lifecycle/restart.
- Test quality: tautologies, shared mutable fixtures, missing edge/integration/E2E coverage.
- Missing functionality relative to [REQUIREMENTS.md](REQUIREMENTS.md).
- Unused/unnecessary dependencies.

## Severity

| Level | Meaning |
|---|---|
| **P0 — Critical** | Fundamental failure or severe data/security risk |
| **P1 — High** | Major gameplay, architecture or correctness defect |
| **P2 — Medium** | Incomplete functionality or significant maintainability issue |
| **P3 — Low** | Minor improvement or cleanup |

Distinguish **defects** (existing behaviour is wrong) from **gaps** (planned behaviour not built) and **improvements**.

## Finding format (required)

```
ID / Severity / Category (defect|gap|improvement)
Location: path:line (symbol)
Evidence: quoted code or command output
Reproduction: exact steps/command and expected vs actual
Impact:
Suggested direction (optional, not applied):
```

Reports must include: gates run + results, list of what was *not* verified, and a clear statement of confidence. Reference line numbers from the revision you reviewed.
