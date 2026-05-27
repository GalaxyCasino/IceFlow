import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const terrainVertexShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float elevation = sin(pos.x * 2.0 + uTime) * cos(pos.y * 2.0 + uTime) * 0.5;
    elevation += sin(pos.x * 5.0 - uTime) * 0.1;
    pos.z += elevation;
    vElevation = elevation;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const terrainFragmentShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    vec3 baseColor = vec3(0.02, 0.02, 0.05);
    float gridX = step(0.95, fract(vUv.x * 30.0));
    float gridY = step(0.95, fract(vUv.y * 30.0));
    float grid = max(gridX, gridY);
    vec3 lineColor = vec3(0.0, 0.94, 1.0);
    float pulse = sin(uTime * 2.0) * 0.5 + 0.5;
    vec3 finalColor = mix(baseColor, lineColor, grid * (0.8 + pulse * 0.2));
    if (vElevation > 0.3) {
      finalColor += vec3(0.5, 1.0, 1.0) * 0.5;
    }
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

function TerrainGrid() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const timeRef = useRef(0)

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), [])

  useFrame((state) => {
    timeRef.current = state.clock.getElapsedTime()
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = timeRef.current
    }
  })

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2.5, 0, 0]}
      position={[0, -2, 0]}
    >
      <planeGeometry args={[40, 40, 100, 100]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={terrainVertexShader}
        fragmentShader={terrainFragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

interface OrbData {
  position: [number, number, number]
  offset: number
  initialY: number
}

function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null)

  const orbs = useMemo<OrbData[]>(() => {
    const data: OrbData[] = []
    for (let i = 0; i < 10; i++) {
      data.push({
        position: [
          (Math.random() - 0.5) * 30,
          Math.random() * 5 + 1,
          (Math.random() - 0.5) * 30,
        ],
        offset: Math.random() * Math.PI * 2,
        initialY: Math.random() * 5 + 1,
      })
    }
    return data
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const time = state.clock.getElapsedTime()
    groupRef.current.children.forEach((child, i) => {
      const orb = orbs[i]
      if (orb) {
        child.position.y = orb.initialY + Math.sin(time + orb.offset) * 0.5
      }
    })
  })

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 10, 0]} color="#00F0FF" intensity={0.3} />
      <TerrainGrid />
      <FloatingOrbs />
    </>
  )
}

export default function TerrainMap() {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0 z-0">
      {isVisible && (
        <Canvas
          camera={{ position: [0, 8, 15], fov: 50 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          style={{ background: 'transparent' }}
        >
          <Scene />
        </Canvas>
      )}
    </div>
  )
}
