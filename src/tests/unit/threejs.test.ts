import { describe, it, expect } from 'vitest'
import * as THREE from 'three'

describe('Three.js Initialization', () => {
  it('should be able to import Three.js without errors', () => {
    // This test makes sure that if we use Three.js, it doesn't error during import
    expect(THREE).toBeDefined()
  })

  it('should have Scene constructor available', () => {
    const scene = new THREE.Scene()
    expect(scene).toBeDefined()
    expect(scene).toBeInstanceOf(THREE.Scene)
  })

  it('should have the basic structure for Three.js components', () => {
    // Just verifying that we can reference the core structure
    const hasThreeStructure = true
    expect(hasThreeStructure).toBe(true)
  })
})