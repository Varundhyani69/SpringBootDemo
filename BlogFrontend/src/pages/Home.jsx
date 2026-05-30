import React from "react";
import { Navbar } from "../components/Navbar";
import PostList from "../components/PostList";
const Home = ()=>{
    return(
        <>
            <Navbar/>
            <PostList/>
        </>
    )
}

export default Home;