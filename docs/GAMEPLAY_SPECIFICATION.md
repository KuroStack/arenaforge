# ArenaForge — Gameplay Specification

Two parts are kept strictly separate: **Part A — Current behaviour** (verified in source) and **Part B — Intended behaviour** (design intent; not implemented unless Part A says so). Part B values are *proposals* marked `[TBD]` where the repository gives no basis.

## Part A — Current behaviour (ACTUAL)

There is **no playable game**. The following is everything the code does.

| Topic | Current rule | Evidence |
|---|---|---|
| Battle initialisation | `initializeBattle(chars)` requires exactly 2 `Character`s, else throws `Battle must be initialized with exactly 2 characters`. Stores them by reference, sets started flag, resets clock/RNG state to seed | `BattleEngine.ts:17-25`, `BattleState.ts:7-10` |
| Default characters | `char-1` "Player1" at (-5,0); `char-2` "Player2" at (5,0); health 100/100, speed 5, attack range 2, attack damage 25, rotation 0, action `'idle'` | `CharacterFactory.ts:12-16`, `Character.ts:14-24` |
| Character state | id, name, position {x,z} (2D plane), rotation (rad), health (clamped 0..max), `alive` (false once health ≤ 0, never revived), `currentAction` free-form string | `Character.ts` |
| Movement | **None.** Per tick, living characters are only clamped to x,z ∈ [-10,10]. Speed is read nowhere | `MovementSystem.ts:11-35`, `BattleEngine.ts:42-47` |
| Combat actions | **None.** No action types, registry, validation, execution | — |
| Energy / cooldowns | **None** (no fields) | — |
| Action lifecycle | **None** (`currentAction` is a label only; no state machine) | — |
| Hit detection | **None** (`attackRange` unused) | — |
| Damage | Only `Character.takeDamage(n)`, callable externally; engine never calls it | `Character.ts:103` |
| AI | **None** | — |
| Player controls | **None** | — |
| Battle completion | **None**: no winner check; engine keeps ticking after a death | probe |
| Restart | **Not functional**: `reset()` clears characters and started flag; caller must build new characters and call `initializeBattle` again | `BattleEngine.ts:58-61` |
| Time | `advanceSimulation(dt)` adds exactly 1/60 s of sim time per call regardless of `dt` | `BattleEngine.ts:32` |

## Part B — Intended gameplay (design intent; NOT IMPLEMENTED)

Derived from the stated product vision; numbers are placeholders to be decided.

1. **Initialisation:** a seed and two (later N) character definitions create a battle in a known state; identical inputs ⇒ identical battle.
2. **Characters:** health, energy, speed, facing, current action with timing; archetypes may be inspired by notable scientists/mathematicians/inventors.
3. **Movement:** continuous movement at `movementSpeed` within the arena, driven by player commands or AI.
4. **Actions:** each action has cost, cooldown, windup/active/recovery phases, range and effect; actions are requested as commands, **validated**, then **executed**.
5. **Energy & cooldowns:** energy regenerates per tick `[TBD]`; cooldowns count down in ticks.
6. **Hit detection:** effect applies if target within range (and cone `[TBD]`) during the active phase.
7. **Damage:** deterministic function of action + attacker/target stats (+ seeded RNG if variance is desired).
8. **AI:** deterministic policy reading state, emitting commands through the same validation as the player.
9. **Player controls:** keyboard/mouse → commands; one character player-controlled.
10. **Completion:** battle ends when one side has no living characters; outcome victory/defeat/draw `[TBD]`.
11. **Restart:** returns to the identical initial state (same seed) or a new seed.
12. **Presentation:** real-time 3D arena with HUD; later animation, cinematic camera, Blender-authored assets.

## Gap summary (Intended vs Actual)

Every item in Part B steps 3–12 is a gap. Steps 1–2 are partially met (data model only). See [REQUIREMENTS.md](REQUIREMENTS.md) for IDs.

## Additional target-model notes and open rules

- Match is created from a **versioned configuration**, seed, arena definition, participant/team mapping and character definitions; static definitions (stats, abilities, asset IDs) separate from mutable runtime state.
- Actions = definitions + runtime instances; checked at execution time, tick-based phases, hit detection at defined active ticks, exactly-once effects, stable ordering of simultaneous events.
- Lifecycle states: configured/ready, running, paused (if supported), completed, reset; terminal outcomes computed by the simulation; post-terminal commands have defined rejection behaviour.
- Presentation (HUD, animation, camera, sound, VFX) is presentation-only.

**Rules still requiring product decisions:** arena dimensions and collision shape · roster/team sizes/ownership · action tick semantics, cancel windows, simultaneous-hit policy · energy regeneration, costs, cooldowns · targeting geometry, facing cone, obstruction · draw/timeout/round/series rules · pause and online/latency policy if networking is ever introduced.
