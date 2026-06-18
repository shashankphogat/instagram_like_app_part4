import React from 'react'
import { useContext } from 'react'
import { PostContext } from '../post.context'
import { feedPostsApi } from '../services/post.api'

const usePost = () => {
    let {loading, setLoading,feed,setFeed}=useContext(PostContext);
    let handleFeed=async ()=>{
        setLoading(true)
        let data=await feedPostsApi();
        setLoading(false)
        setFeed(data)
    }
  return (
    {
        loading,setLoading,feed,setFeed,handleFeed
    }
)
}

export default usePost