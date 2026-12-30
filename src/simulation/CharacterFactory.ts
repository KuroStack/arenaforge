import { Character } from './Character'

export class CharacterFactory {
  public static createCharacter(
    id: string,
    name: string,
    position: { x: number; z: number }
  ): Character {
    return new Character(id, name, position)
  }

  public static createDefaultCharacters(): [Character, Character] {
    const character1 = new Character('char-1', 'Player1', { x: -5, z: 0 })
    const character2 = new Character('char-2', 'Player2', { x: 5, z: 0 })
    return [character1, character2]
  }
}