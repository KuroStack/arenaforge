import { describe, it, expect } from 'vitest'
import { BattleEngine } from '../../../simulation/BattleEngine'
import { Character } from '../../../simulation/Character'
import { CharacterFactory } from '../../../simulation/CharacterFactory'

const setup = () => {
  const [a, b] = CharacterFactory.createDefaultCharacters()
  const engine = new BattleEngine(1)
  engine.initializeBattle([a, b])
  return { a, b, engine }
}

describe('state ownership', () => {
  it('mutating caller-owned characters after init does not change authoritative state', () => {
    const { a, engine } = setup()
    a.takeDamage(60)
    a.setPosition({ x: 9, z: 9 })
    const snap = engine.getSnapshot()
    expect(snap.characters[0].health).toBe(100)
    expect(snap.characters[0].position).toEqual({ x: -5, z: 0 })
  })

  it('two engines initialised from the same instances do not share state', () => {
    const [a, b] = CharacterFactory.createDefaultCharacters()
    const e1 = new BattleEngine(1)
    const e2 = new BattleEngine(1)
    e1.initializeBattle([a, b])
    e2.initializeBattle([a, b])
    e1.getState().getCharacters()[0].takeDamage(50)
    expect(e2.getSnapshot().characters[0].health).toBe(100)
  })
})

describe('snapshots', () => {
  it('contains tick, time, started flag and both characters', () => {
    const { engine } = setup()
    engine.advanceSimulation(1 / 30)
    const snap = engine.getSnapshot()
    expect(snap.tick).toBe(2)
    expect(snap.time).toBeCloseTo(2 / 60)
    expect(snap.started).toBe(true)
    expect(snap.characters.map(c => c.id)).toEqual(['char-1', 'char-2'])
  })

  it('is deeply frozen: mutation throws and cannot alter authoritative state', () => {
    const { engine } = setup()
    const snap = engine.getSnapshot()
    expect(Object.isFrozen(snap)).toBe(true)
    expect(Object.isFrozen(snap.characters)).toBe(true)
    expect(Object.isFrozen(snap.characters[0])).toBe(true)
    expect(Object.isFrozen(snap.characters[0].position)).toBe(true)
    expect(() => { (snap.characters[0] as { health: number }).health = 1 }).toThrow(TypeError)
    expect(engine.getSnapshot().characters[0].health).toBe(100)
  })

  it('is a point-in-time copy: later simulation changes do not alter an old snapshot', () => {
    const { engine } = setup()
    const before = engine.getSnapshot()
    engine.getState().getCharacters()[0].takeDamage(40)
    engine.advanceSimulation(1 / 60)
    expect(before.characters[0].health).toBe(100)
    expect(engine.getSnapshot().characters[0].health).toBe(60)
  })

  it('snapshot before initialisation is empty and not started', () => {
    const snap = new BattleEngine().getSnapshot()
    expect(snap.started).toBe(false)
    expect(snap.characters).toEqual([])
    expect(snap.tick).toBe(0)
  })
})

describe('Character JSON round-trip fidelity', () => {
  it('preserves every field including dead state, action and stats', () => {
    const [a] = CharacterFactory.createDefaultCharacters()
    a.setCurrentAction('attack')
    a.setRotation(2)
    a.takeDamage(500)
    const copy = Character.fromJSON(a.toJSON())
    expect(copy.toJSON()).toEqual(a.toJSON())
    expect(copy.isAlive()).toBe(false)
  })
})
