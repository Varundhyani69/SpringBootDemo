import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Post from './Post';

const PostList = () => {
  const [posts,setPosts] = useState([]);
  useEffect(()=>{
    const fetchPosts = async()=>{
      try {
          const res = await axios.get('http://localhost:8080/api/posts');
          setPosts(res.data);
          console.log(res.data);
          }
      catch (error) {
        console.log(error);
        }
    }
    fetchPosts();
  },[])
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8080/api/posts/${id}`
      );

      setPosts(posts.filter(post => post.id !== id));
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className='flex justify-center items-center'>
      <div className='w-250 shadow-lg rounded-xl'>
        <div className='ml-6'>
          <h1 className='font-bold text-2xl mt-15 '>Latest Posts</h1>
          <div className='mt-5'>
            {posts.map((curr) => (
              <Post key={curr.id} curr={curr} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostList