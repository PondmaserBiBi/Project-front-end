import React from 'react'
import Biglogo from '/img/react-big-logo.png'
import client01 from '/img/clients/01-client-logo.png'
import client02 from '/img/clients/02-client-logo.png'
import client03 from '/img/clients/03-client-logo.png'
import client04 from '/img/clients/04-client-logo.png'
import client05 from '/img/clients/05-client-logo.png'
import client06 from '/img/clients/06-client-logo.png'
import Editor from '/img/editor.png'
import home01 from '/img/home/01-home-icon.png'
import home02 from '/img/home/02-home-icon.png'
import home03 from '/img/home/03-home-icon.png'
import home04 from '/img/home/04-home-icon.png'
import home05 from '/img/home/05-home-icon.png'
import home06 from '/img/home/06-home-icon.png'
import CTA from '../componens/CTA'

function Home() {
    return (
        <>
                {/* section 1 */}

            <div className='dark:bg-zinc-800 dark:text-white'>
                <section className='container mx-auto '>

                    <div className='flex flex-col p-5 md:flex-row md:items-center md:justify-center'>

                        <div className='mx-30'>
                            <h1 className='text-6xl font-bold'>React</h1>
                            <h3 className='my-5 text-3xl'>The library for web and native <br />
                                user interfaces</h3>
                            <a className='bg-[#61DAFB] text-black px-6 py-2 rounded-full inline-block' href="#">Get started</a>
                        </div>

                        <img src={Biglogo} alt="" />
                    </div>

                </section>
       


                {/* section 2 */}

                <section>
                    <div className='container mx-auto py-10 grid grid-cols-1  sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-6 items-center justify-items-center'>
                        <img className='my-5' src={client01} alt="" />
                        <img className='my-5' src={client02} alt="" />
                        <img className='my-5' src={client03} alt="" />
                        <img className='my-5' src={client04} alt="" />
                        <img className='my-5' src={client05} alt="" />
                        <img className='my-5' src={client06} alt="" />

                    </div>
                </section>

                {/* section 3 */}

                <section className='bg-[#61DAFB] dark:bg-zinc-900 dark:text-white'>
                    <div className='container mx-auto text-center py-10'>

                        <h3 className='text-4xl font-bold'>Create user interfaces from components</h3>
                        <p className='my-5 text-xl'>React lets you build user interfaces out of individual pieces called components. <br />
                            Create your own React components like Thumbnail, LikeButton, and Video. Then <br />
                            combine them into entire screens, pages, and apps.</p>
                        <img className='mx-auto' src={Editor} alt="" />
                    </div>
                </section>


                {/* section 4 */}
                <section className='container mx-auto text-center my-10'>
                    <h3 className='text-3xl font-bold'>Why we should use ReactJS forwebsite or<br />
                        application development</h3>

                    <div className='grid grid-cols-1 mx-5 sm:grid-cols-2 md:grid-cols-3 my-10 gap-4 p-10 items-stretch'>

                        <div className=' border-5 border-[#61DAFB] rounded-3xl p-3 '>
                            <img className='mx-auto' src={home01} alt="" />
                            <h6 className='text-xl font-bold my-3'>Component-Based Architecture</h6>
                            <p>ReactJS uses a component-based <br />
                                approach, breaking the UI into reusable <br />
                                components. This makes the code <br />
                                organized, easy to read, and simple to <br />
                                maintain. For example, you can create a <br />
                                Navbar or Button and reuse it across <br />
                                multiple pages.</p>
                        </div>

                        <div className='border-5 border-[#61DAFB] rounded-3xl p-3'>
                            <img className='mx-auto' src={home02} alt="" />
                            <h6 className='text-xl font-bold my-3'>Virtual DOM for High Performance</h6>
                            <p>React utilizes a Virtual DOM, a <br />
                                lightweight copy of the real DOM. When <br />
                                data changes, React calculates only the <br />
                                parts that need updating (diffing) and <br />
                                applies those changes efficiently to the <br />
                                real DOM, resulting in faster rendering <br />
                                compared to direct DOM manipulation.</p>
                        </div>

                        <div className='border-5 border-[#61DAFB] rounded-3xl p-3'>
                            <img className='mx-auto' src={home03} alt="" />
                            <h6 className='text-xl font-bold my-3'>Flexible State Management</h6>
                            <p>React provides tools like useState and <br />
                                useReducer for managing state at the <br />
                                component level. It also supports <br />
                                Context API or Redux for larger projects, <br />
                                enabling smooth data sharing between <br />
                                components.</p>
                        </div>

                        <div className='border-5 border-[#61DAFB] rounded-3xl p-3'>
                            <img className='mx-auto' src={home04} alt="" />
                            <h6 className='text-xl font-bold my-3'>Strong Community and Ecosystem</h6>
                            <p>React has a large developer community <br />
                                and a rich ecosystem of libraries and <br />
                                tools, such as React Router, Material-UI, <br />
                                or Tailwind CSS, which accelerate <br />
                                development. Plus, there’s extensive <br />
                                documentation and online tutorials <br />
                                available.</p>
                        </div>

                        <div className='border-5 border-[#61DAFB] rounded-3xl p-3'>
                            <img className='mx-auto' src={home05} alt="" />
                            <h6 className='text-xl font-bold my-3'>SEO-Friendly with Server-Side Rendering (SSR)</h6>
                            <p>React supports Server-Side Rendering <br />
                                (e.g., via Next.js), making it possible to <br />
                                optimize React-based websites for SEO. <br />
                                This helps search engines index content <br />
                                more effectively.</p>
                        </div>

                        <div className='border-5 border-[#61DAFB] rounded-3xl p-3'>
                            <img className='mx-auto' src={home06} alt="" />
                            <h6 className='text-xl font-bold my-3'>Popularity and Job Market Opportunities</h6>
                            <p>ReactJS is used by leading companies <br />
                                like Facebook, Netflix, and Airbnb, <br />
                                proving its reliability. Developers skilled <br />
                                in React are in high demand, and many <br />
                                companies choose React for new <br />
                                projects.</p>
                        </div>
                    </div>

                </section>

                {/* section 5 */}

                <section className='bg-[#61DAFB] py-20 dark:bg-zinc-900 dark:text-white'>
                    <div className='container mx-auto text-center'>
                        <h3 className='text-3xl font-bold'>Use the best from every platform</h3>
                        <p className='mt-5'>People love web and native apps for different reasons. React lets you build both web apps and <br />
                            native apps using the same skills. It leans upon each platform’s unique strengths to let your <br />
                            interfaces feel just right on every platform.</p>
                    </div>
                </section>

                {/* Section 6 */}

                <CTA />
            </div>

    
        </>
    )
}

export default Home