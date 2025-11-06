import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


function Blog() {


    const [post, setPost] = useState([]);
    const [page, setPage] = useState(1);
    const [hasmore, setHasmore] = useState(true);
    const [loading, setLoading] = useState(false);
    const LIMIT = 5;

    const getPost = async (pagenumber) => {
        setLoading(true);

        try {

            const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                params: {
                    _limit: LIMIT,
                    _page: pagenumber
                }
            });

            if (response.data.length > 0) {
                setPost(prev => [...prev, ...response.data]);
                setHasmore(true);
            } else {
                setHasmore(false);
            }


        } catch (error) {
            console.error('getPost Error', error);
        }
        setLoading(false);

    }

    useEffect(() => {

        getPost(page);

    }, [page]);

    const HandleLoadmore = () => {
        setPage(prev => prev + 1);
    }

    console.log(post);


    return (

        <section className='dark:bg-zinc-800 dark:text-white'>

            <div className='container mx-auto py-10'>
                <h2 className='text-4xl font-bold'>Blog</h2>

                {post.map(posts => (
                    <div className='border-[#CCCCCC] border p-10 rounded-3xl my-5' key={posts.id}>
                        <h3 className='text-3xl font-bold'>{posts.title}</h3>
                        <p className='my-3'>{posts.body}</p>
                        <Link className='text-[#61DAFB]' to={`/blog/post/${posts.id}`}>Read More</Link>
                    </div>
                ))}

                {loading && <p className='mt-5'>Loading...</p>}
                {!loading && hasmore && (
                    <div className='mt-10 text-center'>
                        <button onClick={HandleLoadmore} className='px-6 py-2 bg-sky-300 rounded-full cursor-pointer'>Load more</button>
                    </div>
                )}

                {!loading && !hasmore && <p className='text-center text-gray-400  mt-10'>No more post to load </p>}

            </div>

        </section>
    )
}

export default Blog