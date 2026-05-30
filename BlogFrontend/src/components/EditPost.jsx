import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const EditPost = () => {
    const [curr,setCurr] = useState(null);
    useEffect(()=>{
        const fetchUserById = async() =>{
            const {id} = useParams();
            const response = await axios.get(`http://localhost:8080/api/posts/${id}`);
            setCurr(response.data);
        }
        fetchUserById();
    },[]);
    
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
    const handleSubmit =  async (e) => {
        e.preventDefault();
        if (!data.title || !data.content || !data.author) {
            alert("Please fill all fields");
            return;
        }
        setLoading(true);
        try {
            const response = await axios.put('http://localhost:8080/api/posts/:id',data);            
            console.log(response);
        } catch (error) {
            console.log(error);
        }finally{
            setLoading(false);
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
                    <input value={curr.title} name='title' onChange={handleChange} className='border border-black rounded-md p-2 w-full' type="text" placeholder='Enter Post Title' />
                </div>
                <div className='mt-5'>
                    <label className='text-lg'>Content</label>
                    <br />
                    <input value={curr.content} name='content' onChange={handleChange} className='border border-black rounded-md p-2 w-full' type="text" placeholder='Write your content here...' />
                </div>
                <div className='mt-5'>
                    <label className='text-lg'>Author</label>
                    <br />
                    <input value={curr.author} name='author' onChange={handleChange} className='border border-black rounded-md p-2 w-full' type="text" placeholder='Your name' />
                </div>
                <div>
                    <button type='submit' className='bg-blue-500 w-full rounded-xl h-15 mt-15 text-xl font-bold text-white'>{loading?"Loading":"Edit Post"}</button>
                    <button onClick={useNavigate('/')} className='bg-blue-500 w-full rounded-xl h-15 mt-15 text-xl font-bold text-white'>{loading?"Loading":"Cancel Edit"}</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default EditPost