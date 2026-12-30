import { describe, it, expect } from 'vitest'
import { MovementSystem } from '../../../simulation/MovementSystem'
import { Character } from '../../../simulation/Character'

describe('MovementSystem', () => {
  it('should initialize correctly', () => {
    const movementSystem = new MovementSystem()
    
    expect(movementSystem).toBeDefined()
  })

  it('should enforce arena boundaries correctly', () => {
    const movementSystem = new MovementSystem()
    const character = new Character('char-1', 'Test', { x: 15, z: 15 }) // Outside bounds
    
    // Enforce boundaries 
    movementSystem.enforceArenaBoundaries(character)
    
    const position = character.getPosition()
    expect(position.x).toBeCloseTo(10) // Should be clamped to max
    expect(position.z).toBeCloseTo(10) // Should be clamped to max
  })

  it('should not change position when within bounds', () => {
    const movementSystem = new MovementSystem()
    const character = new Character('char-1', 'Test', { x: 0, z: 0 }) // Within bounds
    
    const originalPosition = character.getPosition()
    
    // Enforce boundaries 
    movementSystem.enforceArenaBoundaries(character)
    
    const newPosition = character.getPosition()
    expect(newPosition.x).toBe(originalPosition.x)
    expect(newPosition.z).toBe(originalPosition.z)
  })

  it('should handle boundary conditions at minimum values', () => {
    const movementSystem = new MovementSystem()
    const character = new Character('char-1', 'Test', { x: -15, z: -15 }) // Outside bounds
    
    // Enforce boundaries 
    movementSystem.enforceArenaBoundaries(character)
    
    const position = character.getPosition()
    expect(position.x).toBeCloseTo(-10) // Should be clamped to min
    expect(position.z).toBeCloseTo(-10) // Should be clamped to min
  })

  it('should return correct arena bounds', () => {
    const movementSystem = new MovementSystem()
    const bounds = movementSystem.getArenaBounds()
    
    expect(bounds.minX).toBe(-10)
    expect(bounds.maxX).toBe(10)
    expect(bounds.minZ).toBe(-10)
    expect(bounds.maxZ).toBe(10)
  })
})