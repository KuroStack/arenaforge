export interface CharacterData {
  id: string
  name: string
  position: { x: number; z: number }
  rotation: number
  health: number
  maxHealth: number
  movementSpeed: number
  attackRange: number
  attackDamage: number
  currentAction: string
  alive: boolean
}

export class Character {
  private id: string
  private name: string
  private position: { x: number; z: number }
  private rotation: number // in radians
  private health: number
  private maxHealth: number
  private movementSpeed: number
  private attackRange: number
  private attackDamage: number
  private currentAction: string
  private alive: boolean

  constructor(
    id: string,
    name: string,
    position: { x: number; z: number },
    rotation: number = 0,
    health: number = 100,
    maxHealth: number = 100,
    movementSpeed: number = 5,
    attackRange: number = 2,
    attackDamage: number = 25
  ) {
    this.id = id
    this.name = name
    this.position = { ...position }
    this.rotation = rotation
    this.health = health
    this.maxHealth = maxHealth
    this.movementSpeed = movementSpeed
    this.attackRange = attackRange
    this.attackDamage = attackDamage
    this.currentAction = 'idle'
    this.alive = true
  }

  // Getters
  public getId(): string {
    return this.id
  }

  public getName(): string {
    return this.name
  }

  public getPosition(): { x: number; z: number } {
    return { ...this.position }
  }

  public getRotation(): number {
    return this.rotation
  }

  public getHealth(): number {
    return this.health
  }

  public getMaxHealth(): number {
    return this.maxHealth
  }

  public getMovementSpeed(): number {
    return this.movementSpeed
  }

  public getAttackRange(): number {
    return this.attackRange
  }

  public getAttackDamage(): number {
    return this.attackDamage
  }

  public getCurrentAction(): string {
    return this.currentAction
  }

  public isAlive(): boolean {
    return this.alive
  }

  // Setters
  public setPosition(position: { x: number; z: number }): void {
    this.position = { ...position }
  }

  public setRotation(rotation: number): void {
    this.rotation = rotation
  }

  public setHealth(health: number): void {
    this.health = Math.max(0, Math.min(health, this.maxHealth))
    if (this.health <= 0) {
      this.alive = false
    }
  }

  public setCurrentAction(action: string): void {
    this.currentAction = action
  }

  public takeDamage(damage: number): void {
    this.setHealth(this.health - damage)
  }

  // Utility methods
  public toJSON(): CharacterData {
    return {
      id: this.id,
      name: this.name,
      position: { ...this.position },
      rotation: this.rotation,
      health: this.health,
      maxHealth: this.maxHealth,
      movementSpeed: this.movementSpeed,
      attackRange: this.attackRange,
      attackDamage: this.attackDamage,
      currentAction: this.currentAction,
      alive: this.alive
    }
  }

  public static fromJSON(data: CharacterData): Character {
    const char = new Character(
      data.id,
      data.name,
      { ...data.position },
      data.rotation,
      data.health,
      data.maxHealth,
      data.movementSpeed,
      data.attackRange,
      data.attackDamage
    )
    char.setCurrentAction(data.currentAction)
    char.alive = data.alive
    return char
  }
}