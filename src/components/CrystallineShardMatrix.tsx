import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  attribute vec3 rotation;
  attribute vec3 aScale;
  varying vec3 vNormal;
  varying vec3 vPos;

  vec3 rotate(vec3 v, vec3 axis, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    float oc = 1.0 - c;
    return mat3(
      oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s, oc * axis.z * axis.x + axis.y * s,
      oc * axis.x * axis.y + axis.z * s, oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s,
      oc * axis.z * axis.x - axis.y * s, oc * axis.y * axis.z + axis.x * s, oc * axis.z * axis.z + c
    ) * v;
  }

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec3 pos = position;
    pos = rotate(pos, vec3(1.0, 1.0, 0.0), uTime + rotation.x);
    pos = rotate(pos, vec3(0.0, 1.0, 1.0), uTime * 0.5 + rotation.y);
    pos *= aScale;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vPos = (modelMatrix * vec4(pos, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  uniform vec3 uLightPos;
  varying vec3 vNormal;
  varying vec3 vPos;

  void main() {
    vec3 lightDir = normalize(uLightPos - vPos);
    float diff = max(dot(vNormal, lightDir), 0.0);
    vec3 iceColor = vec3(0.9, 1.0, 1.0);
    vec3 deepColor = vec3(0.05, 0.1, 0.3);
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0), 3.0);
    vec3 finalColor = mix(iceColor, deepColor, fresnel) * (diff + 0.2);
    float rim = pow(1.0 - diff, 4.0);
    finalColor += vec3(0.0, 0.8, 1.0) * rim * 0.8;
    gl_FragColor = vec4(finalColor, 0.7);
  }
`

const SHARD_COUNT = 1200

interface ShardData {
  pos: [number, number, number]
  rot: [number, number, number]
  scl: [number, number, number]
}

function ShardCloud() {
  const meshRef = useRef<THREE.Points>(null)

  const { geometry, uniforms } = useMemo(() => {
    const shards: ShardData[] = []
    for (let i = 0; i < SHARD_COUNT; i++) {
      shards.push({
        pos: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 15,
        ],
        rot: [
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
        ],
        scl: [
          0.5 + Math.random() * 0.8,
          0.5 + Math.random() * 0.8,
          0.5 + Math.random() * 0.8,
        ],
      })
    }

    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(SHARD_COUNT * 3)
    const rotations = new Float32Array(SHARD_COUNT * 3)
    const scales = new Float32Array(SHARD_COUNT * 3)

    for (let i = 0; i < SHARD_COUNT; i++) {
      const shard = shards[i]
      positions[i * 3] = shard.pos[0]
      positions[i * 3 + 1] = shard.pos[1]
      positions[i * 3 + 2] = shard.pos[2]
      rotations[i * 3] = shard.rot[0]
      rotations[i * 3 + 1] = shard.rot[1]
      rotations[i * 3 + 2] = shard.rot[2]
      scales[i * 3] = shard.scl[0]
      scales[i * 3 + 1] = shard.scl[1]
      scales[i * 3 + 2] = shard.scl[2]
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('rotation', new THREE.BufferAttribute(rotations, 3))
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 3))

    const uniforms = {
      uTime: { value: 0 },
      uLightPos: { value: new THREE.Vector3(5, 5, 5) },
    }

    return { geometry, uniforms }
  }, [])

  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime() * 0.2
    const t = state.clock.getElapsedTime()
    uniforms.uLightPos.value.set(
      Math.sin(t * 0.3) * 8,
      Math.cos(t * 0.2) * 6 + 3,
      Math.sin(t * 0.15) * 5 + 5
    )
  })

  return (
    <points ref={meshRef} geometry={geometry}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function BackgroundGradient() {
  return (
    <mesh position={[0, 0, -10]}>
      <planeGeometry args={[60, 60]} />
      <meshBasicMaterial
        color="#1A0B2E"
        transparent
        opacity={0.3}
      />
    </mesh>
  )
}

export default function CrystallineShardMatrix() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.1} />
        <pointLight position={[5, 5, 5]} color="#00F0FF" intensity={0.5} />
        <pointLight position={[-5, -3, 3]} color="#1A0B2E" intensity={0.3} />
        <BackgroundGradient />
        <ShardCloud />
      </Canvas>
    </div>
  )
}
