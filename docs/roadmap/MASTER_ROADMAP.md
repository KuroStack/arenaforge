# ArenaForge — Master Delivery Roadmap

This is the target-state plan. The current repository baseline must be reconciled first. Historical milestone labels and conversation summaries are not evidence.

## Delivery sequence

| Phase | Milestone | Outcome | Depends on |
|---|---|---|---|
| P0 | Repository baseline and engineering health | Trustworthy install/test/build baseline and CI gates | Current checkout |
| P1 | Deterministic simulation foundation | Headless deterministic engine, commands, movement, snapshots, replay | P0 |
| P2 | Combat domain and battle lifecycle | Validated actions, hit/damage, effects, outcomes, restart | P1 |
| P3 | Player controls and playable AI | PvAI/PvP/team matches through shared command pipeline | P2 |
| P4 | Browser client and 3D presentation | Interactive browser gameplay and E2E/visual QA | P1–P3 |
| P5 | Production character assets and animation | Rigged character asset and animation pipeline | P4 contracts |
| P6 | Reusable arenas and environments | Seeded worlds and spatially consistent visual variants | P1, P4 |
| P7 | Cinematic and narrative production | Script-to-shot timeline, render jobs, Blender backend, QC | P4–P6 |
| P8 | AI-assisted creation and advanced intelligence | Evaluated model workflows and tactical planning | P1–P3, P7 as relevant |
| P9 | Publishing, analytics and monetization | Export/publishing, playback analytics and validated business model | P7–P8 |
| P10 | Release readiness and operations | CI, security, backup, accessibility, release and rollback | P0–P9 |

## Milestone details and tasks
See `milestones/` for scope and exit checklists, and `tasks/` for the individual copy/paste prompts and acceptance criteria.

## Universal dependency rule
Do not begin a milestone merely because its predecessor has a historical label marked complete. Verify predecessor exit criteria against the current code, tests and runtime. If a prerequisite is missing, create a blocker/fix task and resolve it before dependent work.

## Universal Definition of Done
- Acceptance criteria demonstrably pass.
- Tests are written/updated before implementation where appropriate.
- Relevant unit and integration tests pass.
- Playwright tests pass when browser behaviour is affected and the suite is configured.
- Full regression suite passes.
- TypeScript check and production build pass.
- No tests are deleted, weakened, skipped or made tautological.
- No unrelated changes; docs/status match implementation.
- Blocked checks and limitations are explicit.
- Independent review findings are fixed or explicitly accepted.

Any unavailable gate is BLOCKED, never PASS.
