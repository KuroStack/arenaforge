import { describe, it, expect } from 'vitest'
import { BattleState } from '../../../simulation/BattleState'
import { Character } from '../../../simulation/Character'

describe('BattleState', () => {
  it('should initialize with empty characters', () => {
    const state = new BattleState()
    
    expect(state.getCharacters()).toEqual([])
    expect(state.isGameStarted()).toBe(false)
  })

  it('should set and get characters correctly', () => {
    const character1 = new Character('char-1', 'Player1', { x: 0, z: 0 })
    const character2 = new Character('char-2', 'Player2', { x: 0, z: 0 })

    const state = new BattleState()
    state.setCharacters([character1, character2])
    
    expect(state.getCharacters()).toHaveLength(2)
    expect(state.isGameStarted()).toBe(true)
    // State owns private copies (P1-T01): equal data, not the caller's instances
    expect(state.getCharacters()[0]).not.toBe(character1)
    expect(state.getCharacters()[0].toJSON()).toEqual(character1.toJSON())
    expect(state.getCharacters()[1].toJSON()).toEqual(character2.toJSON())
  })

  it('should reset properly', () => {
    const character1 = new Character('char-1', 'Player1', { x: 0, z: 0 })
    const character2 = new Character('char-2', 'Player2', { x: 0, z: 0 })

    const state = new BattleState()
    state.setCharacters([character1, character2])
    
    expect(state.isGameStarted()).toBe(true)
    
    state.reset()
    
    expect(state.getCharacters()).toEqual([])
    expect(state.isGameStarted()).toBe(false)
  })
})