import { describe, it, expect } from 'vitest'
import { BattleEngine } from '../../simulation/BattleEngine'
import { CharacterFactory } from '../../simulation/CharacterFactory'

describe('Simulation Integration', () => {
  it('should initialize and run simulation correctly', () => {
    const engine = new BattleEngine()
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    // Initialize battle
    engine.initializeBattle([character1, character2])
    
    // Verify initial state
    expect(engine.getState().isGameStarted()).toBe(true)
    expect(engine.getState().getCharacters()).toHaveLength(2)
    
    // Advance simulation
    engine.advanceSimulation(0.02)
    
    // Should have advanced time
    expect(engine.getClock().getTime()).toBeGreaterThan(0)
    
    // Should still have characters
    expect(engine.getState().getCharacters()).toHaveLength(2)
  })

  it('should maintain deterministic behavior', () => {
    const engine1 = new BattleEngine()
    const engine2 = new BattleEngine()
    
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    // Initialize both engines with same characters
    engine1.initializeBattle([character1, character2])
    engine2.initializeBattle([character1, character2])
    
    // Advance both engines the same amount of time
    engine1.advanceSimulation(0.032)
    engine2.advanceSimulation(0.032)
    
    // Both should have the same time
    expect(engine1.getClock().getTime()).toBe(engine2.getClock().getTime())
  })

  it('should work without rendering dependencies', () => {
    // Verify we can create and run a simulation
    const engine = new BattleEngine()
    const [character1, character2] = CharacterFactory.createDefaultCharacters()
    
    engine.initializeBattle([character1, character2])
    engine.advanceSimulation(0.016)
    
    // Should not depend on any rendering libraries
    expect(engine).toBeDefined()
    expect(engine.getState().isGameStarted()).toBe(true)
  })
})
describe('Frame-rate independence', () => {
  const simulate = (frameDt: number, frames: number) => {
    const engine = new BattleEngine(1)
    engine.initializeBattle(CharacterFactory.createDefaultCharacters())
    for (let i = 0; i < frames; i++) engine.advanceSimulation(frameDt)
    return engine.getClock().getTicks()
  }

  it('simulates the same number of ticks for one second regardless of frame size', () => {
    expect(simulate(1 / 60, 60)).toBe(60)
    expect(simulate(1 / 30, 30)).toBe(60)
    expect(simulate(1 / 120, 120)).toBe(60)
    expect(Math.abs(simulate(0.001, 1000) - 60)).toBeLessThanOrEqual(1)
  })

  it('does not advance below one fixed step and carries remainder', () => {
    expect(simulate(0.01, 1)).toBe(0)
    expect(simulate(0.01, 2)).toBe(1)
  })
})
