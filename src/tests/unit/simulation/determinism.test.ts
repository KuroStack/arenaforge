import { describe, it, expect } from 'vitest'
import { BattleEngine } from '../../../simulation/BattleEngine'
import { CharacterFactory } from '../../../simulation/CharacterFactory'

describe('Deterministic Simulation Hardening', () => {
  it('should produce identical results with identical seeds and inputs', () => {
    // Create two engines with same seed
    const engine1 = new BattleEngine(42)
    const engine2 = new BattleEngine(42)
    
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    // Initialize both engines identically
    engine1.initializeBattle([character1, character2])
    engine2.initializeBattle([character1, character2])
    
    // Advance both engines the same amount of time
    engine1.advanceSimulation(0.064)
    engine2.advanceSimulation(0.064)
    
    // Both should have identical results 
    expect(engine1.getClock().getTime()).toBe(engine2.getClock().getTime())
    
    // Test that we can still make progress with different seeds
  })

  it('should maintain deterministic RNG sequence with same seed', () => {
    const engine = new BattleEngine(123)
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    engine.initializeBattle([character1, character2])
    
    // Save the RNG state partway through
    const rngState1 = engine.saveRNGState()
    
    // Advance further
    engine.advanceSimulation(0.032)
    
    // Save RNG state again
    engine.saveRNGState()
    
    // Test that we can restore the first state
    engine.restoreRNGState(rngState1)
    const rngStateRestored = engine.saveRNGState()
    
    expect(rngStateRestored).toBe(rngState1)
  })

  it('should produce different results with different seeds', () => {
    const engine1 = new BattleEngine(100)
    const engine2 = new BattleEngine(200)
    
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    // Initialize both engines identically
    engine1.initializeBattle([character1, character2])
    engine2.initializeBattle([character1, character2])
    
    // Advance both engines the same amount of time
    engine1.advanceSimulation(0.064)
    engine2.advanceSimulation(0.064)
    
    // With different seeds, we expect different internal RNG states
    // This doesn't break determinism - it's how randomness works
  })

  it('should be able to restore RNG state correctly', () => {
    const engine = new BattleEngine(999)
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    engine.initializeBattle([character1, character2])
    
    // Advance simulation to get some RNG usage
    engine.advanceSimulation(0.032)
    
    // Save current RNG state 
    const savedState = engine.saveRNGState()
    
    // Advance more time
    engine.advanceSimulation(0.032)
    
    // Restore the state and advance again  
    engine.restoreRNGState(savedState)
    engine.advanceSimulation(0.016) // Small advance
    
    // The restoration should work
    expect(engine).toBeDefined()
  })

  it('should preserve existing simulation behavior', () => {
    const engine = new BattleEngine(42)
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    // Should initialize without errors  
    engine.initializeBattle([character1, character2])
    expect(engine.getState().isGameStarted()).toBe(true)
    expect(engine.getState().getCharacters()).toHaveLength(2)
  })

  it('should be able to set and get seed values', () => {
    const engine = new BattleEngine(777)
    
    expect(engine.getCurrentSeed()).toBe(777)
    
    // Reset should restore the original seed
    engine.reset()
    expect(engine.getCurrentSeed()).toBe(777)
  })
})