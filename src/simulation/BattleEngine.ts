import { BattleState, BattleSnapshot } from './BattleState'
import { Character } from './Character'
import { SimulationClock } from './SimulationClock'
import { MovementSystem } from './MovementSystem'

export class BattleEngine {
  private state: BattleState
  private clock: SimulationClock
  private movementSystem: MovementSystem

  constructor(seed: number = 0) {
    this.state = new BattleState()
    this.clock = new SimulationClock(seed)
    this.movementSystem = new MovementSystem()
  }

  public initializeBattle(characters: Character[]): void {
    // Initialize with two characters as required
    if (characters.length !== 2) {
      throw new Error('Battle must be initialized with exactly 2 characters')
    }
    
    this.state.setCharacters(characters)
    this.clock.reset()
  }

  public advanceSimulation(deltaTime: number): void {
    // Accumulate real elapsed time; simulate whole fixed steps only
    const steps = this.clock.advance(deltaTime)
    const fixedTimeStep = this.clock.getFixedTimeStep()
    for (let i = 0; i < steps; i++) {
      this.updateState(fixedTimeStep)
    }
  }

  private updateState(deltaTime: number): void {
    const characters = this.state.getCharacters()
    
    // Update movement for each character
    characters.forEach(character => {
      if (character.isAlive()) {
        this.movementSystem.updateCharacterPosition(character, deltaTime)
        this.movementSystem.enforceArenaBoundaries(character)
      }
    })
  }

  public getSnapshot(): BattleSnapshot {
    return this.state.getSnapshot(this.clock.getTicks(), this.clock.getTime())
  }

  public getState(): BattleState {
    return this.state
  }

  public getClock(): SimulationClock {
    return this.clock
  }

  public reset(): void {
    this.state.reset()
    this.clock.reset()
  }
  
  public getCurrentSeed(): number {
    return this.clock.getSeed();
  }
  
  public saveRNGState(): number {
    return this.clock.saveRNGState();
  }
  
  public restoreRNGState(state: number): void {
    this.clock.restoreRNGState(state);
  }
}