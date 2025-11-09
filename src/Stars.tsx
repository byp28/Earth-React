import * as THREE from 'three'


 
  const starCount = 100000
  const starVertices = new Float32Array(starCount * 3)
  
  for(let i = 0; i< starCount ; i++){
    const i3 = i * 3;
    starVertices[i3] = (Math.random() - 0.5) * 20000
    starVertices[i3 + 1] = (Math.random() - 0.5) * 20000
    starVertices[i3 + 2] = -Math.random()* 2000
  }

export default function Stars() {


  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach='attributes-position'
          count={starCount}
          itemSize={3}
          array={starVertices} args={[]}        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color={0xffffff}
      />
    </points>
  )
}
