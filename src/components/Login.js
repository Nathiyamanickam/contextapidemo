import React from 'react'
import { useContext } from 'react'
import { LoginContext } from '../contexts/LoginContext'
    

// import { useState } from 'react'

function Login() {
    const {setName,setProfileInfo}=useContext(LoginContext)
    // const [name,setName]=useState("")
    // const [pwd,setPwd]=useState("")
    // const [profileinfo,setProfileInfo]=useState()

    // const show=()=>{
    //     if(name==="Nathiya" && pwd ==="6181")
    //         setProfileInfo(true)
    //     else
    //         setProfileInfo(false)
    // }

  return (
    <div>
        <h1>Login Form</h1>
     <label>Enter Your Username:</label> <input type="text" onChange={(e)=>setName(e.target.value)}placeholder="Enter your Username..."></input><br></br>

     <label>Enter Your Password:</label><input type="password" placeholder="Enter your Password..."></input><br></br>

   <input type="button" onClick={(e)=>setProfileInfo(true)} value="Login"></input>
   <br></br>

   {/* {(profileinfo && name) || "Invalid"} */}
    </div>
  )
}

export default Login

 