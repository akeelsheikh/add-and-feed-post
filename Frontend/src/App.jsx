import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import CreatePost from './pages/CreatePost'

import Feed from './pages/FeedComponent.jsx' 

const Home = () => {
  return (
    <div>
      <h1>My Social App</h1>

      <Link to="/feed">
        <button>Feed</button>
      </Link>

      <Link to="/create-post">
        <button>Add New Post</button>
      </Link>
    </div>
  );
};

const App = ()=>{
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/create-post' element={<CreatePost />} />
        <Route path='/feed' element={<Feed />} />
      </Routes>
    </Router>
    
  )
}
export default App

