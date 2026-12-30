import { Character, CharacterData } from './Character'

export interface BattleSnapshot {
  readonly tick: number
  readonly time: number
  readonly started: boolean
  readonly characters: readonly Readonly<CharacterData>[]
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    Object.values(value as object).forEach(deepFreeze)
  }
  return value
}

export class BattleState {
  private characters: Character[] = []
  private gameStarted: boolean = false

  /** Takes ownership of private copies; later mutation of the caller's objects has no effect. */
  public setCharacters(characters: Character[]): void {
    this.characters = characters.map(c => Character.fromJSON(c.toJSON()))
    this.gameStarted = true
  }

  /** Immutable point-in-time copy for renderers/UI/replay. Never aliases authoritative state. */
  public getSnapshot(tick: number, time: number): BattleSnapshot {
    return deepFreeze({
      tick,
      time,
      started: this.gameStarted,
      characters: this.characters.map(c => c.toJSON()),
    })
  }

  /** Authoritative mutable characters. For simulation systems only; consumers must use getSnapshot(). */
  public getCharacters(): Character[] {
    return this.characters
  }

  public reset(): void {
    this.characters = []
    this.gameStarted = false
  }

  public isGameStarted(): boolean {
    return this.gameStarted
  }
}