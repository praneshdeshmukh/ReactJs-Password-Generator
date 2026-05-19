
import { useState, useCallback, useEffect, useRef } from 'react'


function App() {
  const [length , setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password,setPassword] = useState("")
  const [copied, setCopied] = useState(false)
  
  // useRef hook
  const passwordRef = useRef(null)


  // const passwordGenerator = useCallback(fn , [])

  // to optimise (
  // useCallback--> save it in cache
  // useEffect --> run again if any of these changed)
  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) {
      str +="1234567890"
    }
    if(charAllowed) {
      str +="@#$%^&*~`"
    }
    
    for(let i=0; i<= length;  i++) {
      let char = Math.floor(Math.random()*str.length + 1)
      pass += str.charAt(char)

    }
    setPassword(pass)

  }, [length,numberAllowed,charAllowed, setPassword])

  const copyPasswordToClipBoard = useCallback(()=> {
    setTimeout(()=> {
      passwordRef.current?.select()
    }, 400)

    // passwordRef.current?.setSelectionRange(0,3)
    passwordRef.current?.setSelectionRange(0,999)
    window.navigator.clipboard.writeText(password)
    // the above code 'window' object is not allowed in nextJs as it is SSR
    setTimeout(()=> {
      passwordRef.current?.setSelectionRange(0,0)
      passwordRef.current?.blur()
    }, 900)

    setCopied(true)
    setTimeout(()=> setCopied(false), 2000)
    }, [password])
  
  
  // passwordGenerator()
  
  // to run again
  useEffect(()=>{
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  return (
    <>
        {copied && (
          <div className='fixed top-1 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm z-50'>
            Copied to Clipboard!
          </div>
        )}


      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-stone-800 bg-gray-800'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input 
          type="text"
          value={password}
          className='outline-none w-full py-1 px-3 bg-white'
          placeholder='Password'
          readOnly
          ref={passwordRef}
          />
          <button 
          className='outline-none bg-blue-700 text-white 
          px-3 py-0.5 shrink-0'
          onClick={copyPasswordToClipBoard}>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" 
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setLength(e.target.value)}}
            />
            <label className='text-white' > Length : {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={numberAllowed}
            id='numberInput'
            onChange={() => {
              setNumberAllowed((prev)=> !prev)
            }} />
            <label htmlFor='numberInput' className='text-white'>Numbers</label>
          </div>
 
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={charAllowed}
            id='charInput'
            onChange={() => {
              setCharAllowed((prev)=> !prev)
            }} />
            <label htmlFor='charInput' className='text-white'>Charachters</label>

          </div>
        </div>
      </div>
    </>
  )
}

export default App
