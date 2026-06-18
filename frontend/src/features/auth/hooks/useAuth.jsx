import { useContext } from "react";
import { authContext } from "../auth.context";

function useAuth(){
    let authStatesProvider=useContext(authContext)
    return authStatesProvider
}

export {useAuth}