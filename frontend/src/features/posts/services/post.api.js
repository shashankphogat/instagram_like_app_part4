import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:3000/api/user",
    withCredentials:true
})

async function feedPostsApi(){
    let user = await api.get("/post/feedPosts");
    return user.data.posts;
}

export {
    feedPostsApi
}