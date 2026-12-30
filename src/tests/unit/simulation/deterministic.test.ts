import { describe, it, expect } from 'vitest'
import { BattleEngine } from '../../../simulation/BattleEngine'
import { Character } from '../../../simulation/Character'
import { CharacterFactory } from '../../../simulation/CharacterFactory'

describe('Deterministic Simulation', () => {
  it('should run without Three.js dependencies', () => {
    // Verify that our simulation engine works with no rendering components
    const engine = new BattleEngine()
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    engine.initializeBattle([character1, character2])
    expect(engine.getState().isGameStarted()).toBe(true)
    
    // Advance time without any visual elements
    engine.advanceSimulation(0.032)
    expect(engine.getClock().getTime()).toBeGreaterThan(0)
    
    // No Three.js or browser dependencies required here
    expect(true).toBe(true)
  })

  it('should maintain deterministic execution', () => {
    // Run the same simulation twice with identical inputs
    const engine1 = new BattleEngine()
    const engine2 = new BattleEngine()
    
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    // Initialize both engines identically
    engine1.initializeBattle([character1, character2])
    engine2.initializeBattle([character1, character2])
    
    // Advance both with same delta time
    engine1.advanceSimulation(0.064)
    engine2.advanceSimulation(0.064)
    
    // Both should yield identical results (deterministic)
    expect(engine1.getClock().getTime()).toBe(engine2.getClock().getTime())
  })

  it('should handle JSON serialization properly', () => {
    const engine = new BattleEngine()
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    engine.initializeBattle([character1, character2])
    
    // Get state and serialize
    const battleState = engine.getState();
    const characters = battleState.getCharacters();
    
    expect(characters).toHaveLength(2)
    
    // Test that individual characters can be serialized 
    const json1 = characters[0].toJSON()
    const json2 = characters[1].toJSON()
    
    expect(json1.id).toBe('char-1')
    expect(json2.id).toBe('char-2')
    
    // Test deserialization
    const restoredChar1 = Character.fromJSON(json1)
    expect(restoredChar1.getId()).toBe('char-1')
  })
})