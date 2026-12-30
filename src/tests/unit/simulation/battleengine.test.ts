import { describe, it, expect } from 'vitest'
import { BattleEngine } from '../../../simulation/BattleEngine'
import { Character } from '../../../simulation/Character'

describe('BattleEngine', () => {
  it('should initialize correctly', () => {
    const engine = new BattleEngine()
    
    expect(engine).toBeDefined()
  })

  it('should initialize battle with two characters', () => {
    const character1 = new Character('char-1', 'Player1', { x: 0, z: 0 })
    const character2 = new Character('char-2', 'Player2', { x: 0, z: 0 })

    const engine = new BattleEngine()
    engine.initializeBattle([character1, character2])
    
    const state = engine.getState()
    expect(state.getCharacters()).toHaveLength(2)
    expect(state.isGameStarted()).toBe(true)
  })

  it('should throw error when initializing with wrong number of characters', () => {
    const character1 = new Character('char-1', 'Player1', { x: 0, z: 0 })

    const engine = new BattleEngine()
    
    expect(() => {
      engine.initializeBattle([character1])
    }).toThrow('Battle must be initialized with exactly 2 characters')
  })

  it('should reset properly', () => {
    const character1 = new Character('char-1', 'Player1', { x: 0, z: 0 })
    const character2 = new Character('char-2', 'Player2', { x: 0, z: 0 })

    const engine = new BattleEngine()
    engine.initializeBattle([character1, character2])
    
    expect(engine.getState().isGameStarted()).toBe(true)
    
    engine.reset()
    
    expect(engine.getState().isGameStarted()).toBe(false)
    expect(engine.getState().getCharacters()).toHaveLength(0)
  })

  it('should advance simulation correctly', () => {
    const character1 = new Character('char-1', 'Player1', { x: 0, z: 0 })
    const character2 = new Character('char-2', 'Player2', { x: 0, z: 0 })

    const engine = new BattleEngine()
    engine.initializeBattle([character1, character2])
    
    const initialTime = engine.getClock().getTime()
    
    // Advance simulation with some time delta
    engine.advanceSimulation(0.02) // > one 1/60 s fixed step
    
    const currentTime = engine.getClock().getTime()
    expect(currentTime).toBeGreaterThan(initialTime)
  })
})