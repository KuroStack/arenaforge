import { describe, it, expect } from 'vitest'
import { SimulationClock } from '../../../simulation/SimulationClock'

const STEP = 1 / 60

describe('SimulationClock delta validation', () => {
  it.each([NaN, Infinity, -Infinity, -0.01])('rejects invalid delta %s without changing state', bad => {
    const clock = new SimulationClock()
    clock.advance(STEP)
    expect(() => clock.advance(bad)).toThrow(RangeError)
    expect(clock.getTicks()).toBe(1)
  })

  it('accepts zero delta as a no-op', () => {
    const clock = new SimulationClock()
    expect(clock.advance(0)).toBe(0)
    expect(clock.getTicks()).toBe(0)
  })
})

describe('SimulationClock catch-up policy (cap-and-drop)', () => {
  it('defaults to a documented cap and drops the excess backlog', () => {
    const clock = new SimulationClock()
    const steps = clock.advance(10) // 10 s stall
    expect(steps).toBe(clock.getMaxCatchUpSteps())
    expect(clock.getTicks()).toBe(clock.getMaxCatchUpSteps())
    expect(clock.getDroppedTicks()).toBe(600 - clock.getMaxCatchUpSteps())
    expect(clock.getAccumulator()).toBeLessThan(STEP)
  })

  it('does not drop anything at or below the cap', () => {
    const clock = new SimulationClock(0, { maxCatchUpSteps: 5 })
    expect(clock.advance(5 * STEP)).toBe(5)
    expect(clock.getDroppedTicks()).toBe(0)
  })

  it('honours a custom cap and is deterministic for identical delta sequences', () => {
    const run = () => {
      const c = new SimulationClock(0, { maxCatchUpSteps: 3 })
      ;[0.5, 0.004, 0.2, 0.017].forEach(d => c.advance(d))
      return [c.getTicks(), c.getDroppedTicks(), c.getAccumulator()]
    }
    expect(run()).toEqual(run())
  })

  it('rejects an invalid cap', () => {
    expect(() => new SimulationClock(0, { maxCatchUpSteps: 0 })).toThrow(RangeError)
    expect(() => new SimulationClock(0, { maxCatchUpSteps: 1.5 })).toThrow(RangeError)
  })

  it('reset clears ticks, accumulator and dropped counter', () => {
    const clock = new SimulationClock()
    clock.advance(10)
    clock.reset()
    expect([clock.getTicks(), clock.getDroppedTicks(), clock.getAccumulator()]).toEqual([0, 0, 0])
  })
})

describe('frame partition independence', () => {
  it('same total time in different partitions yields the same ticks (within cap)', () => {
    const ticks = (parts: number[]) => {
      const c = new SimulationClock()
      parts.forEach(p => c.advance(p))
      return c.getTicks()
    }
    expect(ticks([0.1])).toBe(ticks(Array(10).fill(0.01)))
    expect(ticks(Array(30).fill(1 / 30))).toBe(ticks(Array(120).fill(1 / 120)))
    expect(ticks([0.5])).toBe(10) // beyond the cap the policy, not partitioning, decides
  })
})
