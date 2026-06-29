import { useState } from 'react'
import './App.css'

function App() {
  
 //let counter = 15   
 // When we  declare the counter like this then its value cant reflect in the UI. 
 // It updates in the background only.

 const [counter,setCounter] = useState(0);

 const addValue = ()=>{
  setCounter( counter + 1);
 }
const removeValue =()=>{
  setCounter(counter - 1);
}
  return (
    <>
      <h1>learning react.js with Hitesh Choudhary</h1>
      <h2>React Counter App</h2>
      <h2>Count: {counter}</h2>
      <div>
        <button
        onClick={addValue}
      >Add value</button>{" "}
      <button
      onClick={removeValue}>Subtract value</button> 
      </div>
      <p>This is a simple counter app built with React.</p>
    </>
  )
}

export default App
