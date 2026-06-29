import { useState ,useCallback,useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const [length,setLength] = useState(8);
  const [numbersAllowed , setNumbersAllowed] = useState(false);
  const [charAllowed , setCharAllowed] = useState(false);
  const [password,setPassword] = useState("");

  const passwordRef = useRef(null);

  const copyTextToClipboard = ()=>{
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  }

  const generatePassword = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numbersAllowed)
    {
        str+="1234567890"
    }
    if(charAllowed)
    {
        str+="!@#$%^&*()-+"
    }
    for(let i=0;i<length;i++)
    {
        const index = Math.floor(Math.random()*str.length);
        pass+=str[index];
    }
    setPassword(pass);
  },[length,numbersAllowed,charAllowed])
  

  useEffect(()=>{
    generatePassword();
  },[length,numbersAllowed,charAllowed])

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input
        type='text'
        value={password}
        className='outline-none  w-full py-1 px-3 bg-white'
        placeholder='Password'
        readOnly
        ref={passwordRef}
        />
        <button
        onClick={copyTextToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
    <input
    type='range'
    min = {6}
    max ={100}
    className='cursor-pointer'
    onChange={(event)=>setLength(event.target.value)} 
    />
    <label htmlFor='length'>Length : {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
        <input type='checkbox'
        defaultChecked = {numbersAllowed}
        onChange={()=>{
          setNumbersAllowed((prev)=>!prev)
        }}
        />
        <label htmlFor='number'>Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
        <input type='checkbox'
        defaultChecked = {charAllowed}
        onChange={()=>{
         setCharAllowed((prev)=>!prev)
        }}
        />
        <label htmlFor='character'>Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
