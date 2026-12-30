# P5 — Production Character Assets and Animation

**Outcome:** Create a reusable asset pipeline for rigged characters and presentation animation.

## Task checklist

- [ ] [P5-T01 — Define character asset and rig contract](../../tasks/P5-T01_define-character-asset-and-rig-contract.md): Specify GLB/GLTF metadata, scale, origin, skeleton compatibility and animation names.
- [ ] [P5-T02 — Implement GLB/GLTF import and validation](../../tasks/P5-T02_implement-glb-gltf-import-and-validation.md): Load supported character assets safely and report invalid/missing assets.
- [ ] [P5-T03 — Implement rig compatibility and retargeting](../../tasks/P5-T03_implement-rig-compatibility-and-retargeting.md): Support agreed skeleton profiles and controlled retargeting.
- [ ] [P5-T04 — Implement character animation state mapping](../../tasks/P5-T04_implement-character-animation-state-mapping.md): Map simulation states/events to animation clips and blends.
- [ ] [P5-T05 — Drive animation from events and snapshots](../../tasks/P5-T05_drive-animation-from-events-and-snapshots.md): Integrate animation controller with the renderer adapter without coupling gameplay to clips.
- [ ] [P5-T06 — Add asset performance budgets and LOD](../../tasks/P5-T06_add-asset-performance-budgets-and-lod.md): Establish texture/material/geometry budgets and LOD strategies.
- [ ] [P5-T07 — Build automated asset validation scenes](../../tasks/P5-T07_build-automated-asset-validation-scenes.md): Create repeatable smoke scenes for imported character assets and animation clips.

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
