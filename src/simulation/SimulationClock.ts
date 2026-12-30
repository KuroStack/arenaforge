export class SimulationClock {
  private time: number = 0
  private deltaTime: number = 0
  private fixedTimeStep: number = 1 / 60 // 60 FPS
  private accumulator: number = 0
  private ticks: number = 0
  private rngSeed: number = 0
  private rngState: number = 0

  constructor(seed: number = 0) {
    this.rngSeed = seed;
    this.rngState = seed;
  }

  /** Accumulates real elapsed time and returns the number of fixed steps to simulate. */
  public advance(deltaTime: number): number {
    this.deltaTime = deltaTime
    this.accumulator += deltaTime

    let steps = 0
    // Epsilon absorbs float error so e.g. 60 x (1/60) yields exactly 60 steps
    while (this.accumulator >= this.fixedTimeStep - 1e-9) {
      this.ticks += 1
      this.accumulator -= this.fixedTimeStep
      steps += 1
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
    this.deltaTime = 0
    this.accumulator = 0
    this.rngState = this.rngSeed;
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

  // Deterministic random number generator (Linear Congruential Generator)
  public nextRandom(): number {
    // Using a simple LCG for deterministic behavior
    this.rngState = (this.rngState * 1664525 + 1013904223) % Math.pow(2, 32);
    return this.rngState / Math.pow(2, 32);
  }

  public setSeed(seed: number): void {
    this.rngSeed = seed;
    this.rngState = seed;
  }

  public getSeed(): number {
    return this.rngSeed;
  }

  public saveRNGState(): number {
    return this.rngState;
  }

  public restoreRNGState(state: number): void {
    this.rngState = state;
  }
}