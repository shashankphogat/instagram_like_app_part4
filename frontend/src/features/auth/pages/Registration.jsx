import React from 'react'
import { Link, useNavigate } from 'react-router'
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import "../style/auth.scss"

const Registration = () => {
    let[username, setUsername]=useState("");
    let[email, setEmail]=useState("");
    let[password, setPassword]=useState("");
    let{loading,handleRegister}=useAuth();
    let navigate=useNavigate();

    async function handleSubmit(e){
        e.preventDefault();
        try{
        await handleRegister(username,email,password);
            navigate("/");
        }
        catch(error){
            console.log(error);
        }
    }

    if(loading){
        return<main><h1>Loading...</h1></main>
    }
  return (
    <div className='main'>
    <h1>Registration</h1>
         <div className='container'>
            <input placeholder="Username" value={username} onChange={(e)=>{setUsername(e.target.value)}}></input>
            <input placeholder="Email" value={email} onChange={(e)=>{setEmail(e.target.value)}}></input>
            <input placeholder="Password" value={password} onChange={(e)=>{setPassword(e.target.value)}}></input>
        <button onClick={(e)=>{handleSubmit(e)}}>Register</button>
        </div>
        <p>Already registered ? Click here to <Link to={"/login"}>Login</Link></p>
        </div>
  )
}

export default Registration