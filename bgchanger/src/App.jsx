import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 
  const [color,setcolor] = useState('olive');

 /*  function changeColour(color){
    setcolor(color)
  } */

  return (
   <div className = "w-full min-h-screen flex items-end justify-center p-3 gap-4" style = {{
    background : color
   }}>
        <button
        onClick={()=>setcolor('red')}
         className="p-2 rounded-md text-black bg-red-400 text-2xl">Red</button>
        <button 
        onClick={()=>setcolor('green')}
        className=" p-2 rounded-md text-black bg-green-400 text-2xl">Green</button>
   </div>
  )
}

export default App
