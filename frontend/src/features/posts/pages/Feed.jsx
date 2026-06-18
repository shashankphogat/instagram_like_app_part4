import React, { useEffect } from 'react'
import "../style/post.scss"
import Post from '../components/Post'
import usePost from '../hooks/usePost'

const Feed = () => {
  let {handleFeed,feed,loading,setFeed,setLoading}=usePost();
  async function callFeed(){
    await handleFeed();
  }
  useEffect(()=>{
    callFeed();
  },[])

  if(loading || !feed){
    return <main>
      <h1>Loading...</h1>
    </main>
  }
  
  return (
    <main className="feed_container">
      <div className="feed">
        {feed.map((item)=>
          <Post user={item.userId} post={item}/>
        )}
      </div>
    </main>
  )
}

export default Feed