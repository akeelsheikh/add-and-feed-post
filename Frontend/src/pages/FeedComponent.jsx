import React,{useState} from 'react'
import { useEffect } from 'react'
import axios from 'axios';

const Feed = () => {

  const [posts, setPosts] = useState([
    {
      _id:"1",
      image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      caption:"beautiful scenery ",
    }
  ])

  useEffect(() =>{
    axios.get("http://localhost:3000/posts")
    
    .then((res)=>{
      //console.log(res.data); 
      setPosts(res.data.posts)
      
    })
  },[])

  return (
    
    <section className='feed-section'>
      {
        posts.length > 0 ? (
          posts.map((post) =>(
            <div key={post._id} className='post-card'>
              <img src={post.image} alt={post.caption} />
              <p>{post.caption}</p>

            </div>
        ))
        ) :(
          <h1>No post available</h1>
        )
      }
    </section>
  )
}

export default Feed;







// import React, { useState, useEffect } from 'react'
// import axios from 'axios'

// const Feed = () => {

//   const [posts, setPosts] = useState([])

//   useEffect(() => {
//     axios.get("http://localhost:3000/posts")
//       .then((res) => {
//         console.log(res.data)
//         setPosts(res.data.posts)
//       })
//       .catch((err) => {
//         console.log("Error fetching posts:", err)
//       })
//   }, [])

//   return (
//     <section className='feed-section'>
//       {
//         posts.length > 0 ? (
//           posts.map((post) => (
//             <div key={post._id} className='post-card'>
//               <img 
//                 src={post.image} 
//                 alt="post" 
//                 style={{ width: "300px" }}
//               />
//               <p>{post.caption}</p>
//             </div>
//           ))
//         ) : (
//           <h1>No post available</h1>
//         )
//       }
//     </section>
//   )
// }

// export default Feed