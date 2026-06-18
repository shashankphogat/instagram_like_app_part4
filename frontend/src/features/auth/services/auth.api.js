import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:3000/api/auth",
    withCredentials:true
})

async function loginApi(username,password){
    let user = await api.post("/login",{username,password},{
    withCredentials: true,
  })
    return user
}

async function registerApi(username,email,password){
    let user = await api.post("/register",{username,email,password},{
    withCredentials: true,
  })
    return user
}

export {
    loginApi,
    registerApi
}