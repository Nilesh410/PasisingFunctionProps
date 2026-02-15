import { useState } from "react"
import Button from "./components/Button"
const App = () => {
  const [count,setCount]=useState(0)
  //  function handleClick()
  // {
  //    alert("Button Clicked")
  // }
  // function handleLogin()
  // {
  //    alert("Login Successfully")
  // }
  // function incrementCounter()
  // {
  //    setCount(count+1)
  // }
  return (
    <div>
        <Button text="Increment Counter" handleClick={()=>setCount(count+1)}>
           <h1>Count : {count}</h1>
        </Button>
        {/* <Button text="Login" handleClick={handleLogin}>

        </Button> */}
    </div>
  )
}

export default App