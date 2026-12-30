# ArenaForge Milestone and Development Prompt Pack

This package is a repository-ready planning/documentation set. It contains the product/architecture context, source-baseline cautions, a multi-phase roadmap, milestone checklists, and a copyable implementation prompt for every task ID.

## Install into repository

Extract the ZIP at the repository root, preserving paths. Review any existing files with the same names before overwriting them. This pack is documentation-only and must not replace application source, tests or configuration.

## Recommended order

1. Read `AGENTS.md` and `docs/IMPLEMENTATION_STATUS.md`.
2. Execute P0-T01 and P0-T02 to establish the exact current baseline.
3. Resolve P0 blockers before beginning P1+ feature implementation.
4. Run one task at a time using the matching `docs/roadmap/tasks/Px-Tyy_*.md` prompt.
5. Have Codex/Claude/Cursor independently review changes read-only before merge for high-risk tasks.

## Key files

- `AGENTS.md`: shared rules for OpenCode, Codex, Claude Code and Cursor.
- `docs/roadmap/MASTER_ROADMAP.md`: complete target-state roadmap and dependency order.
- `docs/roadmap/milestones/`: milestone scope and exit checklists.
- `docs/roadmap/tasks/`: individual copy/paste task prompts and acceptance criteria.
- `docs/roadmap/TASK_INDEX.md`: task directory and dependency overview.
- `docs/IMPLEMENTATION_STATUS.md`: source-inspection baseline and items requiring fresh execution.

## Important accuracy note

The task list is a target plan, not proof that any listed feature is implemented. The source inspection used to seed this pack found a small simulation domain and a simple R3F box scene, but no verified combat, AI, input, playable match, character-asset or cinematic pipeline in the inspected source. Re-run baseline checks against the current revision before changing task status.
