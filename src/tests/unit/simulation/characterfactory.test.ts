import { describe, it, expect } from 'vitest'
import { CharacterFactory } from '../../../simulation/CharacterFactory'

describe('CharacterFactory', () => {
  it('should create a character with specified properties', () => {
    const character = CharacterFactory.createCharacter('test-1', 'Test Character', { x: 1, z: 2 })
    
    expect(character.getId()).toBe('test-1')
    expect(character.getName()).toBe('Test Character')
    expect(character.getPosition()).toEqual({ x: 1, z: 2 })
    expect(character.isAlive()).toBe(true)
  })

  it('should create default characters', () => {
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    expect(character1.getId()).toBe('char-1')
    expect(character1.getName()).toBe('Player1')
    expect(character1.getPosition()).toEqual({ x: -5, z: 0 })
    
    expect(character2.getId()).toBe('char-2')
    expect(character2.getName()).toBe('Player2')
    expect(character2.getPosition()).toEqual({ x: 5, z: 0 })
    
    // Verify they are different instances
    expect(character1).not.toBe(character2)
  })

  it('should have correct default properties', () => {
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    expect(character1.getMovementSpeed()).toBe(5)
    expect(character1.getAttackRange()).toBe(2)
    expect(character1.getAttackDamage()).toBe(25)
    
    expect(character2.getMovementSpeed()).toBe(5)
    expect(character2.getAttackRange()).toBe(2)
    expect(character2.getAttackDamage()).toBe(25)
  })
})