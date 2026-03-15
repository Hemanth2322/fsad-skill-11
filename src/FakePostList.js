import React,{useState,useEffect} from "react";
import axios from "axios";

function FakePostList(){

    const [posts,setPosts] = useState([]);

    const loadPosts = ()=>{
        axios.get("https://dummyjson.com/posts")
            .then(res=>{
                setPosts(res.data.posts);
            });
    };

    useEffect(()=>{
        loadPosts();
    },[]);

    return(

        <div>

            <h2>Fake API Posts</h2>

            <button onClick={loadPosts}>Refresh</button>

            <ul>
                {posts.map(post=>(
                    <li key={post.id}>
                        <b>{post.title}</b>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>

        </div>

    );
}

export default FakePostList;
