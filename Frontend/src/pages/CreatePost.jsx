import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {

  const navigate=useNavigate()

    const handleSubmit = async (e) => {
      e.preventDefault()

      const formData = new FormData(e.target)
    // formData.append("image", image)
    // formData.append("caption", caption)

     axios.post("http://localhost:3000/create-post", formData)
     .then((res) =>{

        // alert("Post created successfully")
        // e.target.reset()
        // console.log(res);

        navigate("/feed")
        

     })
     .catch((err) =>{
        console.log(err);
        alert("Error creating post")
        
     })






    }


  return (
    <section className='create-post-section'>
      <h1>Create post</h1>

      <form onSubmit={handleSubmit}>
        <input type="file" name="image" accept="image/*" />
        <input type="text" name='caption' placeholder='Enter caption' required />
        <button type='submit'>Submit</button>

      </form>

    </section>
  )
}

export default CreatePost;




// import React, { useState } from 'react'
// import axios from 'axios'

// const CreatePost = () => {

//   const [image, setImage] = useState(null)
//   const [caption, setCaption] = useState("")

//   const handleSubmit = async (e) => {
//     e.preventDefault()

//     const formData = new FormData()
//     formData.append("image", image)
//     formData.append("caption", caption)

//     try {
//       const res = await axios.post("http://localhost:3000/create-post", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data"
//         }
//       })

//       console.log(res.data)
//       alert("Post created successfully")

//       // redirect to feed
//       window.location.href = "/feed"

//     } catch (err) {
//       console.log(err)
//       alert("Error uploading post")
//     }
//   }

//   return (
//     <section className='create-post-section'>
//       <h1>Create post</h1>

//       <form onSubmit={handleSubmit}>
//         <input 
//           type="file" 
//           accept="image/*"
//           onChange={(e) => setImage(e.target.files[0])}
//           required
//         />

//         <input 
//           type="text" 
//           placeholder='Enter caption'
//           value={caption}
//           onChange={(e) => setCaption(e.target.value)}
//           required
//         />

//         <button type='submit'>Submit</button>
//       </form>
//     </section>
//   )
// }

// export default CreatePost
