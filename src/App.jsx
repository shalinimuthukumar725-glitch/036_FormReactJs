import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const[count,setCount]=useState("")
  const [age,setAge] = useState("")
  const [email,setEmail] = useState("")
  const [forms,setForms]= useState("")
  const [inputs,setInputs]= useState('')



  return (
   <>

   {/* <form action="" > */}
    <label htmlFor="">Enter Your Name:</label>
    <input type="text" onChange={(e)=>setCount(e.target.value)}/> <br /> <br />
  
    <label htmlFor="">Enter Your age:</label>
    <input type="number" onChange={(e)=>setAge(e.target.value)}/> <br /> <br />
    
    <label htmlFor="">email:</label>
    <input type="email" onChange={(e)=>setEmail(e.target.value)}/> <br /> <br />

    <label htmlFor="">phoneNo:</label>
    <input type="number" onChange={(e)=>setForms(e.target.value)}/> <br /> <br /> 

    <button onClick={()=>setInputs(true)}>Print</button>
    <h1>{(inputs)? count:""}</h1>
    <h1>{(inputs)? age:""}</h1>
    <h1>{(inputs)? email:""}</h1>
    <h1>{(inputs)? forms:""}</h1>
   {/* </form> */}


   </>
  )
}

export default App
