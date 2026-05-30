import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Navbar = () => {
    const navigate = useNavigate();
    const handleCreateButton = () =>{
        navigate('/create');
    }
  return (
    <div className='flex justify-between pl-15 pr-15 pt-8 h-25 shadow-lg'>
        <h1 className='font-bold text-3xl'>BlogApp</h1>
        <button className='bg-blue-500 text-white font-bold text-xl pl-3 pr-3 rounded-xl h-12' onClick={handleCreateButton}>Create Post</button>
    </div>
  )
}
