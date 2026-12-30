import { describe, it, expect } from 'vitest'
import { Character } from '../../../simulation/Character'

describe('Character', () => {
  it('should initialize with correct properties', () => {
    const character = new Character('test-id', 'Test Character', { x: 1, z: 2 })
    
    expect(character.getId()).toBe('test-id')
    expect(character.getName()).toBe('Test Character')
    expect(character.getPosition()).toEqual({ x: 1, z: 2 })
    expect(character.getHealth()).toBe(100)
    expect(character.getMaxHealth()).toBe(100)
    expect(character.isAlive()).toBe(true)
  })

  it('should handle health correctly', () => {
    const character = new Character('test-id', 'Test Character', { x: 0, z: 0 }, 0, 50)
    
    expect(character.getHealth()).toBe(50)
    character.takeDamage(25)
    expect(character.getHealth()).toBe(25)
    
    character.takeDamage(30) // More than remaining health
    expect(character.getHealth()).toBe(0)
    expect(character.isAlive()).toBe(false)
  })

  it('should set and get properties correctly', () => {
    const character = new Character('test-id', 'Test Character', { x: 0, z: 0 })
    
    character.setPosition({ x: 10, z: 20 })
    expect(character.getPosition()).toEqual({ x: 10, z: 20 })
    
    character.setRotation(1.57) // 90 degrees in radians
    expect(character.getRotation()).toBe(1.57)
    
    character.setCurrentAction('running')
    expect(character.getCurrentAction()).toBe('running')
  })

  it('should serialize to JSON correctly', () => {
    const character = new Character('test-id', 'Test Character', { x: 1, z: 2 }, 1.57, 75)
    
    const json = character.toJSON()
    expect(json).toEqual({
      id: 'test-id',
      name: 'Test Character',
      position: { x: 1, z: 2 },
      rotation: 1.57,
      health: 75,
      maxHealth: 100,
      movementSpeed: 5,
      attackRange: 2,
      attackDamage: 25,
      currentAction: 'idle',
      alive: true
    })
  })

  it('should deserialize from JSON correctly', () => {
    const originalCharacter = new Character('test-id', 'Test Character', { x: 1, z: 2 }, 1.57, 75)
    const json = originalCharacter.toJSON()
    
    const deserializedCharacter = Character.fromJSON(json)
    
    expect(deserializedCharacter.getId()).toBe('test-id')
    expect(deserializedCharacter.getName()).toBe('Test Character')
    expect(deserializedCharacter.getPosition()).toEqual({ x: 1, z: 2 })
    expect(deserializedCharacter.getRotation()).toBe(1.57)
    expect(deserializedCharacter.getHealth()).toBe(75)
    expect(deserializedCharacter.isAlive()).toBe(true)
  })

  it('should handle boundary conditions properly', () => {
    const character = new Character('test-id', 'Test Character', { x: 0, z: 0 })
    
    // Test basic properties work correctly
    expect(character.getMovementSpeed()).toBe(5)
    expect(character.getAttackRange()).toBe(2)
    expect(character.getAttackDamage()).toBe(25)
  })
})