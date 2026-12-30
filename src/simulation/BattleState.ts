import { Character } from './Character'

export class BattleState {
  private characters: Character[] = []
  private gameStarted: boolean = false

  public setCharacters(characters: Character[]): void {
    this.characters = characters
    this.gameStarted = true
  }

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