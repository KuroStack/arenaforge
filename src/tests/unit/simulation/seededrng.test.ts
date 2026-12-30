import { describe, it, expect } from 'vitest'
import { SeededRng } from '../../../simulation/SeededRng'
import { SimulationClock } from '../../../simulation/SimulationClock'
import { BattleEngine } from '../../../simulation/BattleEngine'

// Independent reference: LCG x' = (x*1664525 + 1013904223) mod 2^32, computed with BigInt
const VEC0 = [1013904223, 1196435762, 3519870697, 2868466484]
const VEC42 = [1083814273, 378494188, 2479403867, 955863294]
const U32 = (n: number) => n / 2 ** 32

describe('SeededRng known-answer vectors', () => {
  it('seed 0', () => {
    const r = new SeededRng(0)
    expect([r.nextUint32(), r.nextUint32(), r.nextUint32(), r.nextUint32()]).toEqual(VEC0)
  })
  it('seed 42', () => {
    const r = new SeededRng(42)
    expect([r.nextUint32(), r.nextUint32(), r.nextUint32(), r.nextUint32()]).toEqual(VEC42)
  })
  it('next() is uint32 / 2^32 and always in [0,1)', () => {
    const r = new SeededRng(42)
    expect(r.next()).toBe(U32(VEC42[0]))
    const r2 = new SeededRng(7)
    for (let i = 0; i < 10_000; i++) { const v = r2.next(); expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThan(1) }
  })
})

describe('seed normalisation', () => {
  it('maps negative, fractional and >2^32 seeds to uint32 by documented rule (trunc then >>>0)', () => {
    expect(new SeededRng(2 ** 32 + 5).getSeed()).toBe(5)
    expect(new SeededRng(-1).getSeed()).toBe(0xffffffff)
    expect(new SeededRng(3.9).getSeed()).toBe(3)
    expect(new SeededRng(2 ** 32 + 42).nextUint32()).toBe(VEC42[0])
  })
  it('rejects NaN and infinities', () => {
    for (const bad of [NaN, Infinity, -Infinity]) expect(() => new SeededRng(bad)).toThrow(RangeError)
  })
})

describe('save / restore', () => {
  it('restoring a saved state resumes the exact sequence', () => {
    const r = new SeededRng(99)
    r.nextUint32(); r.nextUint32()
    const saved = r.saveState()
    const expected = [r.nextUint32(), r.nextUint32(), r.nextUint32()]
    r.restoreState(saved)
    expect([r.nextUint32(), r.nextUint32(), r.nextUint32()]).toEqual(expected)
  })
  it('state transfers to a fresh instance', () => {
    const a = new SeededRng(5); a.nextUint32()
    const b = new SeededRng(0); b.restoreState(a.saveState())
    expect(b.nextUint32()).toBe(a.nextUint32())
  })
  it('rejects invalid states', () => {
    const r = new SeededRng(1)
    for (const bad of [NaN, -1, 1.5, 2 ** 32, Infinity]) expect(() => r.restoreState(bad)).toThrow(RangeError)
  })
  it('reset returns to the seed', () => {
    const r = new SeededRng(3); const first = r.nextUint32(); r.nextUint32(); r.reset()
    expect(r.nextUint32()).toBe(first)
  })
})

describe('clock/engine integration', () => {
  it('SimulationClock.nextRandom matches SeededRng for the same seed', () => {
    const clock = new SimulationClock(42)
    expect(clock.nextRandom()).toBe(U32(VEC42[0]))
    expect(clock.nextRandom()).toBe(U32(VEC42[1]))
  })
  it('engine RNG save/restore resumes the exact sequence', () => {
    const e = new BattleEngine(42)
    const saved = e.saveRNGState()
    const clock = e.getClock()
    const a = [clock.nextRandom(), clock.nextRandom()]
    e.restoreRNGState(saved)
    expect([clock.nextRandom(), clock.nextRandom()]).toEqual(a)
  })
  it('engine reset rewinds the RNG to the seed', () => {
    const e = new BattleEngine(42)
    const first = e.getClock().nextRandom()
    e.reset()
    expect(e.getClock().nextRandom()).toBe(first)
  })
  it('setSeed re-normalises and resets state', () => {
    const c = new SimulationClock(1)
    c.nextRandom(); c.setSeed(2 ** 32 + 42)
    expect(c.getSeed()).toBe(42)
    expect(c.nextRandom()).toBe(U32(VEC42[0]))
  })
})
