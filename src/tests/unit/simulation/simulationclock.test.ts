import { describe, it, expect } from 'vitest'
import { SimulationClock } from '../../../simulation/SimulationClock'

describe('SimulationClock', () => {
  it('should initialize with zero time and correct default step', () => {
    const clock = new SimulationClock()
    
    expect(clock.getTime()).toBe(0)
    expect(clock.getDeltaTime()).toBe(0)
    expect(clock.getFixedTimeStep()).toBeCloseTo(1 / 60)
  })

  it('should advance time correctly with fixed timestep when accumulator >= step', () => {
    const clock = new SimulationClock()
    
    // Advance by a small amount - smaller than fixed timestep, so no fixed step is taken
    clock.advance(0.001) 
    expect(clock.getTime()).toBeCloseTo(0) // Should not advance due to accumulator < fixedTimeStep
    
    // Now add enough time for one fixed timestep
    clock.advance(0.02) // 0.001 + 0.02 = 0.021, still less than 1/60 (~0.017)
    
    // Add more to cross threshold 
    clock.advance(0.01) // Now we should have crossed the threshold of ~0.017
    expect(clock.getTime()).toBeCloseTo(1 / 60) // Should be one fixed timestep now
  })

  it('should accumulate time correctly for multiple fixed timesteps', () => {
    const clock = new SimulationClock()
    
    // Add up to multiple fixed timesteps
    clock.advance(0.1) // This will trigger at least one timestep due to 0.1 > 1/60
    
    expect(clock.getTime()).toBeGreaterThan(0)
  })

  it('should reset properly', () => {
    const clock = new SimulationClock()
    
    // Advance time
    clock.advance(0.1)
    
    // Reset
    clock.reset()
    
    expect(clock.getTime()).toBe(0)
    expect(clock.getDeltaTime()).toBe(0)
    expect(clock.getAccumulator()).toBe(0)
  })
})