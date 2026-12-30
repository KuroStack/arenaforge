import React from 'react'
import { Canvas } from '@react-three/fiber'

// DOM UI lives outside <Canvas>; only three.js objects may be children of <Canvas>.
const App: React.FC = () => {
  return (
    <div className="app" style={{ width: '100vw', height: '100vh' }}>
      <Canvas>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 2]} />
        <mesh>
          <boxGeometry />
          <meshStandardMaterial color="orange" />
        </mesh>
      </Canvas>
    </div>
  )
}

export default App
