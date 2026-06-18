import { createContext, useState } from "react";

export const PostContext=createContext()
    
export const PostContextProvider=({children})=>{
    let [loading,setLoading]=useState(false);
    let [feed,setFeed]=useState("");
    return <PostContext.Provider value={{loading,setLoading,feed,setFeed}}>
        {children}
    </PostContext.Provider>
}