import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const Post = ({curr,onDelete}) => {
  const navigate = useNavigate();
  const handleEdit = async(id)=>{
    navigate(`/edit/${id}`);
  }
  const handleDelete = async(id)=>{
    try {
      await axios.delete(`http://localhost:8080/api/posts/${id}`);
      navigate('/');
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className='w-full mb-5'>
        <div>
            <h2 className='font-bold text-2xl'>{curr.title}</h2>
            <p >{curr.content}</p>
            <p><i>{curr.author}</i></p>
        </div>
        <div className='flex justify-between pr-15'>
            <button onClick={()=>handleEdit(curr.id)} className='bg-blue-500 rounded-xl pt-2 pb-2 text-white font-bold w-full mr-5'>Edit</button>
            <button onClick={()=>onDelete(curr.id)} className='bg-red-500 rounded-xl pt-2 pb-2 text-white font-bold w-full mr-5'>Delete</button>
        </div>
    </div>
  )
}

export default Post