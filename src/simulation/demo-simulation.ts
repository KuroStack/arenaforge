// Simple demo to verify simulation works without rendering
import { BattleEngine } from './BattleEngine'
import { CharacterFactory } from './CharacterFactory'

console.log('Starting ArenaForge M1.2 Simulation Demo...')

try {
  // Create battle engine
  const engine = new BattleEngine()
  
  // Create default characters
  const [character1, character2] = CharacterFactory.createDefaultCharacters()
  
  // Initialize battle
  engine.initializeBattle([character1, character2])
  
  console.log('Battle initialized with 2 characters')
  console.log(`Character 1: ${character1.getName()} at position (${character1.getPosition().x}, ${character1.getPosition().z})`)
  console.log(`Character 2: ${character2.getName()} at position (${character2.getPosition().x}, ${character2.getPosition().z})`)
  
  // Advance simulation time
  engine.advanceSimulation(0.032)
  
  console.log(`Simulation time advanced to: ${engine.getClock().getTime().toFixed(4)} seconds`)
  
  // Test JSON serialization
  const state = engine.getState()
  const characters = state.getCharacters()
  const json1 = characters[0].toJSON()
  console.log('Character serialized successfully:')
  console.log(JSON.stringify(json1, null, 2))
  
  console.log('✅ Simulation demo completed successfully!')
  console.log('No Three.js or rendering dependencies required.')
  
} catch (error) {
  console.error('❌ Demo failed:', error)
  throw error
}