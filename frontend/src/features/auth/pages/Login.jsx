import React from 'react'
import "../style/auth.scss"
import {useAuth} from '../hooks/useAuth';
import { Link } from 'react-router';
import { useState } from 'react';
import { useNavigate } from 'react-router';

const Login = () => {
    let{handleLogin,loading,setLoading}=useAuth();
    let[username, setUsername]=useState("");
    let[password, setPassword]=useState("");
    let navigate=useNavigate()
    async function login(){
        try{
        await handleLogin(username,password)
        navigate("/")
        }catch(err){
            console.log(err);
        }
    }
    if(loading){
        return <main>
            <h1>Loading...</h1>
        </main>
    }

  return (
    <div className='main'>
        <h1>Login</h1>
        <div className='container'>
            <input placeholder="Username" value={username} onChange={(e)=>{setUsername(e.target.value)}}></input>
            <input placeholder="Password" value={password} onChange={(e)=>{setPassword(e.target.value)}}></input>
        <button onClick={login}>Login</button>
        </div>
        <p>Not registered ? Click here to <Link to={"/register"}>Register</Link></p>
        </div>
  )
}

export default Login