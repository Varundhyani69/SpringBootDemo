import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export const CreatePost = () => {
    const [loading,setLoading] = useState(false);
    const [data, setData] = useState({
        title:'',
        content:'',
        author:''
    });
    const handleChange = (e)=>{
        setData({
            ...data,
            [e.target.name]:e.target.value
        });
    }
    const navigate = useNavigate();
    const handleSubmit =  async (e) => {
        e.preventDefault();
        if (!data.title || !data.content || !data.author) {
            alert("Please fill all fields");
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8080/api/posts',data);            
            console.log(response);
        } catch (error) {
            console.log(error);
        }finally{
            setLoading(false);
            navigate('/');
        }
    }
  return (
    <div className="flex justify-center items-center h-screen bg-white">
        <div className='h-200 w-250 shadow-xl rounded-lg'>
            <h1 className='h-15 text-2xl text-center pt-5'>Create New Post</h1>
            <form onSubmit={handleSubmit} className='pl-10 w-225 '>
                <div className='mt-5'>
                    <label className='text-lg'>Title</label>
                    <br />
                    <input name='title' onChange={handleChange} className='border border-black rounded-md p-2 w-full' type="text" placeholder='Enter Post Title' />
                </div>
                <div className='mt-5'>
                    <label className='text-lg'>Content</label>
                    <br />
                    <input name='content' onChange={handleChange} className='border border-black rounded-md p-2 w-full' type="text" placeholder='Write your content here...' />
                </div>
                <div className='mt-5'>
                    <label className='text-lg'>Author</label>
                    <br />
                    <input name='author' onChange={handleChange} className='border border-black rounded-md p-2 w-full' type="text" placeholder='Your name' />
                </div>
                <button type='submit' className='bg-blue-500 w-full rounded-xl h-15 mt-15 text-xl font-bold text-white'>{loading?"Loading":"Publish Post"}</button>
            </form>
        </div>
    </div>
  )
}
