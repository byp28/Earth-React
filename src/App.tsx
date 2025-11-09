import { Canvas } from "@react-three/fiber"
import Earth from "./Earth"
import Stars from "./Stars"
import Atmosphere from "./Atmosphere"




function App() {


  return (
    <div className="main">
      <Canvas>
        <Earth/>
        <Atmosphere/>
        <Stars/>
      </Canvas>
    </div>
  )
}

export default App
