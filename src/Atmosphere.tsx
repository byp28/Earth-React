import { useRef } from "react"
import { type ThreeElements} from "@react-three/fiber"
import atmosphereVertexShader from './shaders/atmosphereVertex.glsl?raw'
import atmosphereFragmentShader from './shaders/atmosphereFragment.glsl?raw'
import * as THREE from 'three'

export default function Atmosphere(props: ThreeElements['mesh']) {
    const meshRef = useRef<THREE.Mesh>(null!)
    const sphere = new THREE.SphereGeometry(3.8,50,50)
    const materials = new THREE.ShaderMaterial({
        vertexShader : atmosphereVertexShader,
        fragmentShader : atmosphereFragmentShader,
        blending : THREE.AdditiveBlending,
        side : THREE.BackSide
    })
  return (
    <mesh
        {...props}
        ref={meshRef}
        scale={1}
        geometry={sphere}
        material={materials}
    >

    </mesh>
  )
}
