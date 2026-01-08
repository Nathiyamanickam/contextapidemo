import React from 'react'
import { useContext } from 'react'
import { LoginContext } from '../contexts/LoginContext'
    

import { useState } from 'react'

function Login() {
   const {name,setName,pwd,setPwd,setProfileInfo}=useContext(LoginContext);
   const [error, setError] = useState("")


    // const [name,setName]=useState("")
    // const [pwd,setPwd]=useState("")
    // const [profileinfo,setProfileInfo]=useState()

    const show=()=>{
        if(name==="Nathiya" && pwd ==="6181"){
            setProfileInfo(true)
          setError("")
    }   
           else{
            setError("Invalid Username or Password")
  }
            
    }
  
  return (
    <div>
        <h1>Login Form</h1>
     <label>Enter Your Username:</label> <input type="text" onChange={(e)=>setName(e.target.value)}placeholder="Enter your Username..."></input><br></br>

     <label>Enter Your Password:</label><input type="password" onChange={(e)=>setPwd(e.target.value)} placeholder="Enter your Password..."></input><br></br>

   <input type="button" onClick={(e)=>show()} value="Login"></input>
   <br></br>
     {error && <p style={{ color: "red" }}>{error}</p>}
{/* 
        {(profile && "Valid User: "+name) || "Invalid User"} */}

   
    </div>
  )
}

export default Login

 