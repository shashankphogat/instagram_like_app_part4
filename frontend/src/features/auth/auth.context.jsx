import { createContext } from "react";
import { useState } from "react";
import { loginApi,registerApi } from "./services/auth.api";

export let authContext=createContext();

function UserProvider({children}){
    let[loading,setLoading]=useState(false);

    async function handleLogin(username,password){
        setLoading(true);
        await loginApi(username,password);
        setLoading(false)
    }

     async function handleRegister(username,email,password){
        setLoading(true);
        await registerApi(username,email,password);
        setLoading(false);
    }
    
    return <authContext.Provider value={{handleLogin, handleRegister, loading,setLoading}}
>{children}</authContext.Provider>
}

export default UserProvider
