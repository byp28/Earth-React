import { type ThreeElements, useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from 'three'
import vertexShader from './shaders/vertex.glsl?raw'
import fragmentShader from './shaders/fragment.glsl?raw'


export default function Earth(props: ThreeElements['mesh']) {
    const meshRef = useRef<THREE.Mesh>(null!)

    const sphere =  new THREE.SphereGeometry(2.7,50,50)
    const materiel = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
        uniforms: {
            globeTexture : {
                value : new THREE.TextureLoader().load('./texture/globe.jpg')
            }
        }
    })



    useFrame((_state, delta) => {
        meshRef.current.rotation.y += delta*0.08
        //RotateAnimeSpere(delta*0.02)
    })


  return (
    <mesh
        {...props}
        ref={meshRef}
        scale={1}
        geometry={sphere}
        material={materiel}
    >

    </mesh>
  )
}
