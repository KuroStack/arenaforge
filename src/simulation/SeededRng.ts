/**
 * Deterministic PRNG contract (P1-T03).
 *
 * Algorithm: 32-bit LCG  x' = (x * 1664525 + 1013904223) mod 2^32  (Numerical Recipes constants).
 * Arithmetic uses Math.imul + >>> 0, exact on every JS runtime (no float precision loss).
 * Not cryptographic and statistically modest; chosen to keep existing sequences stable.
 *
 * Seed normalisation: must be finite (else RangeError); then Math.trunc, then >>> 0 (uint32).
 * State: a single uint32; saveState()/restoreState() round-trip exactly; restoreState
 * rejects anything that is not an integer in [0, 2^32).
 * next() returns uint32 / 2^32, i.e. in [0, 1).
 */
export class SeededRng {
  private seed: number
  private state: number

  constructor(seed: number = 0) {
    this.seed = SeededRng.normalizeSeed(seed)
    this.state = this.seed
  }

  public static normalizeSeed(seed: number): number {
    if (!Number.isFinite(seed)) {
      throw new RangeError(`Invalid seed: ${seed}`)
    }
    return Math.trunc(seed) >>> 0
  }

  public nextUint32(): number {
    this.state = (Math.imul(this.state, 1664525) + 1013904223) >>> 0
    return this.state
  }

  public next(): number {
    return this.nextUint32() / 4294967296
  }

  public getSeed(): number {
    return this.seed
  }

  public setSeed(seed: number): void {
    this.seed = SeededRng.normalizeSeed(seed)
    this.state = this.seed
  }

  public reset(): void {
    this.state = this.seed
  }

  public saveState(): number {
    return this.state
  }

  public restoreState(state: number): void {
    if (!Number.isInteger(state) || state < 0 || state > 0xffffffff) {
      throw new RangeError(`Invalid RNG state: ${state}`)
    }
    this.state = state
  }
}
