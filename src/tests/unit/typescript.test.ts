import { describe, it, expect } from 'vitest'

describe('Basic TypeScript Functionality', () => {
  it('should handle basic types correctly', () => {
    const message: string = 'Hello ArenaForge'
    const count: number = 42
    const isActive: boolean = true
    
    expect(message).toBe('Hello ArenaForge')
    expect(count).toBe(42)
    expect(isActive).toBe(true)
  })

  it('should handle arrays correctly', () => {
    const numbers: number[] = [1, 2, 3, 4, 5]
    expect(numbers.length).toBe(5)
    expect(numbers[0]).toBe(1)
  })

  it('should handle objects correctly', () => {
    const config = {
      name: 'ArenaForge',
      version: '1.1',
      isDevelopment: true
    }
    
    expect(config.name).toBe('ArenaForge')
    expect(config.version).toBe('1.1')
    expect(config.isDevelopment).toBe(true)
  })
})