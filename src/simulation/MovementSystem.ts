import { Character } from './Character'

export class MovementSystem {
  private readonly ARENA_BOUNDS = {
    minX: -10,
    maxX: 10,
    minZ: -10,
    maxZ: 10
  }

  public updateCharacterPosition(_character: Character, _deltaTime: number): void {
    // In a real implementation this would handle movement logic with velocity
    // For now we'll leave it as placeholder but keep the interface intact
    // Movement behavior would be implemented in future phases
    
    // Movement is not implemented yet (placeholder; see docs/REQUIREMENTS.md CHAR-003).
  }

  public enforceArenaBoundaries(character: Character): void {
    const position = character.getPosition()
    const boundedPosition = {
      x: Math.max(this.ARENA_BOUNDS.minX, Math.min(this.ARENA_BOUNDS.maxX, position.x)),
      z: Math.max(this.ARENA_BOUNDS.minZ, Math.min(this.ARENA_BOUNDS.maxZ, position.z))
    }

    // Only set new position if boundaries were exceeded
    if (position.x !== boundedPosition.x || position.z !== boundedPosition.z) {
      character.setPosition(boundedPosition)
    }
  }

  public getArenaBounds(): { minX: number; maxX: number; minZ: number; maxZ: number } {
    return { ...this.ARENA_BOUNDS }
  }
}