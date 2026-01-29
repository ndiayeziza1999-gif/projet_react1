import { BiSolidQuoteAltLeft } from "react-icons/bi"
import Herosection from "./composente/herosection"
import Services from "./composente/services"
import Original from "./composente/original"
import About from "./composente/About"
import Question from "./composente/question"
import Bare from "./composente/bare"



function App() {
  return (
    
   <div className="h-screen">
    <Herosection/>
    <Services/>
    <Original/>
    <About/>
    <Question/>
    <Bare/> 


    </div>
  )
}

export default App
