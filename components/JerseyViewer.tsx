'use client'
import { useRef, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Stars, Float, PresentationControls, Environment } from '@react-three/drei'
import * as THREE from 'three'

function JerseyMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const texture = useLoader(THREE.TextureLoader, '/jersey.png')
  
  // Auto-rotate slowly
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.4}>
      <mesh ref={meshRef} castShadow>
        {/* Main jersey plane */}
        <planeGeometry args={[3.2, 3.8, 1, 1]} />
        <meshStandardMaterial
          map={texture}
          side={THREE.FrontSide}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {/* Back side - dark card */}
      <mesh rotation={[0, Math.PI, 0]} position={[0, 0, -0.01]}>
        <planeGeometry args={[3.2, 3.8]} />
        <meshStandardMaterial color="#111118" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Subtle glow plane behind */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[4, 4.5]} />
        <meshBasicMaterial color="#e4b020" transparent opacity={0.03} />
      </mesh>
    </Float>
  )
}

function Particles() {
  const count = 80
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20
  }
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#e4b020" size={0.04} transparent opacity={0.6} />
    </points>
  )
}

export default function JerseyViewer() {
  return (
    <div style={{ width: '100%', height: '100%', cursor: 'grab' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
        <directionalLight position={[-5, -3, 3]} intensity={0.4} color="#e4b020" />
        <pointLight position={[0, 0, 8]} intensity={0.5} color="#ffffff" />
        
        <Stars radius={60} depth={40} count={600} factor={1.5} saturation={0} fade speed={0.5} />
        <Particles />
        
        <Suspense fallback={null}>
          <PresentationControls
            global
            rotation={[0, 0, 0]}
            polar={[-0.3, 0.3]}
            azimuth={[-Infinity, Infinity]}
            config={{ mass: 2, tension: 400 }}
            snap={{ mass: 4, tension: 400 }}
          >
            <JerseyMesh />
          </PresentationControls>
        </Suspense>
      </Canvas>
    </div>
  )
}
