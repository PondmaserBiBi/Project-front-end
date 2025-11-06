import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

function Post() {

    const [post, setPost] = useState([]);

    const { id } = useParams();

    useEffect(() => {

        async function getPost() {

            try {
                const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
                setPost(response.data);
            } catch (error) {

                console.error("Fetch Post Error", error);

            }

        }

        getPost();

    }, [])

    console.log(post);

    return (

        <div>

            {post ? (

                <div className='container mx-auto py-10'>
                    <Link to='/blog' className='rounded-full bg-[#CCCC] px-5 py-2 inline-block mb-5'>Go back</Link>
                    <h2 className='text-3xl font-bold'>{post.title}</h2>
                    <p className='my-5'>{post.body}</p>
                </div>

            ) : (
                <p>Loading...</p>
            )}

        </div>
    )
}

export default Post