# P7 — Cinematic and Narrative Production Pipeline

**Outcome:** Translate scripts and simulation events into directed, reviewable and reproducible cinematic sequences.

## Task checklist

- [ ] [P7-T01 — Define screenplay, scene and shot schemas](../../tasks/P7-T01_define-screenplay-scene-and-shot-schemas.md): Create versioned structured formats for projects, scripts, scenes, shots and timeline data.
- [ ] [P7-T02 — Build script breakdown workflow](../../tasks/P7-T02_build-script-breakdown-workflow.md): Convert user-provided script into structured characters, locations, dialogue, actions and shot intentions.
- [ ] [P7-T03 — Implement deterministic scene timeline](../../tasks/P7-T03_implement-deterministic-scene-timeline.md): Build a versioned timeline that schedules shots, actions, dialogue and simulation events.
- [ ] [P7-T04 — Implement camera language and shot orchestration](../../tasks/P7-T04_implement-camera-language-and-shot-orchestration.md): Create camera rigs, shot types, framing rules, blocking and transitions.
- [ ] [P7-T05 — Implement dialogue, subtitles and audio sync](../../tasks/P7-T05_implement-dialogue-subtitles-and-audio-sync.md): Support dialogue cues, subtitle timing, voice/audio tracks and synchronization.
- [ ] [P7-T06 — Build render job graph and resumability](../../tasks/P7-T06_build-render-job-graph-and-resumability.md): Represent preview/final rendering as dependency jobs with statuses and outputs.
- [ ] [P7-T07 — Integrate Blender production backend](../../tasks/P7-T07_integrate-blender-production-backend.md): Connect Blender as an optional backend behind a stable render interface.
- [ ] [P7-T08 — Implement render quality control](../../tasks/P7-T08_implement-render-quality-control.md): Detect missing assets, clipping, black frames, broken output, timing and audio sync problems.
- [ ] [P7-T09 — Create end-to-end short-film fixture](../../tasks/P7-T09_create-end-to-end-short-film-fixture.md): Demonstrate a complete small script-to-scene-to-render workflow.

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
