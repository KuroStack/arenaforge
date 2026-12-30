import { SeededRng } from './SeededRng'

export interface SimulationClockOptions {
  /** Max fixed steps simulated per advance() call. Excess backlog is dropped (cap-and-drop). */
  maxCatchUpSteps?: number
}

/**
 * Fixed-step clock. Integer `ticks` are authoritative; `time = ticks * fixedTimeStep`.
 * Policy: delta must be finite and >= 0 (else RangeError, state unchanged).
 * Catch-up: at most `maxCatchUpSteps` (default 10) steps per call; remaining whole
 * steps are discarded and counted in `droppedTicks` so a stall cannot cause a spiral of death.
 */
export class SimulationClock {
  private maxCatchUpSteps: number = 10
  private droppedTicks: number = 0
  private time: number = 0
  private deltaTime: number = 0
  private fixedTimeStep: number = 1 / 60 // 60 FPS
  private accumulator: number = 0
  private ticks: number = 0
  private rng: SeededRng

  constructor(seed: number = 0, options: SimulationClockOptions = {}) {
    this.rng = new SeededRng(seed)
    if (options.maxCatchUpSteps !== undefined) {
      if (!Number.isInteger(options.maxCatchUpSteps) || options.maxCatchUpSteps < 1) {
        throw new RangeError('maxCatchUpSteps must be an integer >= 1')
      }
      this.maxCatchUpSteps = options.maxCatchUpSteps
    }
  }

  public getMaxCatchUpSteps(): number {
    return this.maxCatchUpSteps
  }

  public getDroppedTicks(): number {
    return this.droppedTicks
  }

  /** Accumulates real elapsed time and returns the number of fixed steps to simulate. */
  public advance(deltaTime: number): number {
    if (!Number.isFinite(deltaTime) || deltaTime < 0) {
      throw new RangeError(`Invalid delta time: ${deltaTime}`)
    }
    this.deltaTime = deltaTime
    this.accumulator += deltaTime

    let steps = 0
    // Epsilon absorbs float error so e.g. 60 x (1/60) yields exactly 60 steps
    while (steps < this.maxCatchUpSteps && this.accumulator >= this.fixedTimeStep - 1e-9) {
      this.ticks += 1
      this.accumulator -= this.fixedTimeStep
      steps += 1
    }
    if (this.accumulator >= this.fixedTimeStep - 1e-9) {
      const dropped = Math.floor((this.accumulator + 1e-9) / this.fixedTimeStep)
      this.droppedTicks += dropped
      this.accumulator = Math.max(0, this.accumulator - dropped * this.fixedTimeStep)
    }
    this.time = this.ticks * this.fixedTimeStep
    return steps
  }

  public getTicks(): number {
    return this.ticks
  }

  public reset(): void {
    this.time = 0
    this.ticks = 0
    this.droppedTicks = 0
    this.deltaTime = 0
    this.accumulator = 0
    this.rng.reset()
  }

  public getTime(): number {
    return this.time
  }

  public getDeltaTime(): number {
    return this.deltaTime
  }

  public getFixedTimeStep(): number {
    return this.fixedTimeStep
  }
  
  public getAccumulator(): number {
    return this.accumulator
  }

  // Deterministic RNG: see SeededRng for the contract
  public nextRandom(): number {
    return this.rng.next()
  }

  public setSeed(seed: number): void {
    this.rng.setSeed(seed)
  }

  public getSeed(): number {
    return this.rng.getSeed()
  }

  public saveRNGState(): number {
    return this.rng.saveState()
  }

  public restoreRNGState(state: number): void {
    this.rng.restoreState(state)
  }
}
