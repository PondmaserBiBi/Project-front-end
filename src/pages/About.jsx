import React from 'react'
import about01 from '/img/about/01-about-icon.png'
import about02 from '/img/about/02-about-icon.png'
import about03 from '/img/about/03-about-icon.png'
import about04 from '/img/about/04-about-icon.png'
import about05 from '/img/about/05-about-icon.png'
import about06 from '/img/about/06-about-icon.png'
import reactinstall from '/img/react-install-command.png'
import CTA from '../componens/CTA'

function About() {
    return (
    <div>    
        <div className='dark:bg-zinc-800 dark:text-white'>
            {/* section 1 */}
            <section className='py-30 text-center'>
                <h3 className='text-5xl font-bold'>About React</h3>
                <h5 className='text-2xl my-5'>The library for web and native <br />
                    user interfaces</h5>
            </section>

            {/* section 2 */}
            <section className='bg-[#61DAFB] text-center py-20 dark:bg-zinc-900 text-white'>
                <h4 className='text-3xl font-bold'>What is ReactJS?</h4>
                <p className='my-5'>ReactJS (commonly referred to as React) is an open-source JavaScript library developed by Facebook in <br />
                    2013. It’s designed for building user interfaces (UI), particularly for single-page applications (SPAs) where <br />
                    fast and interactive experiences are essential. Unlike a full framework, React focuses solely on the "view" <br />
                    layer of an application, giving developers flexibility to pair it with other tools or libraries.</p>
            </section>

            {/* section 3 */}

            <section className='text-center py-15'>
                <h4 className='text-3xl font-bold'>Purpose of ReactJS</h4>
                <p p className='my-5'>React was created to simplify the process of building dynamic and reusable UI components. Its primary <br />
                    goal is to make it easier to manage complex interfaces by breaking them into smaller, self-contained <br />
                    pieces (components) that can update efficiently when data changes. It’s widely used for web <br />
                    development and can also power mobile apps via React Native.</p>
            </section>

            {/* section 4 */}

            <section className='text-center '>
                <h4 className='text-3xl font-bold mb-10'>Key Features of ReactJS</h4>

                <div className='grid grid-cols-1 mx-5 sm:grid-cols-2 md:grid-cols-3 gap-4 p-10 mb-10 items-stretch'>

                    <div className='text-center border-5 border-[#61DAFB] rounded-3xl p-5'>
                        <img className='mx-auto' src={about01} alt="" />
                        <h6>Component-Based Design</h6>
                        <p>React allows developers to create <br />
                            reusable UI components (e.g., buttons, <br />
                            forms, or navigation bars) that can be <br />
                            combined to build complex interfaces. <br />
                            This modular approach improves code <br />
                            organization and scalability.</p>
                    </div>

                    <div className='text-center border-5 border-[#61DAFB] rounded-3xl p-5'>
                        <img className='mx-auto' src={about02} alt="" />
                        <h6>Virtual DOM</h6>
                        <p>React uses a Virtual DOM to optimize <br />
                            performance. Instead of updating the <br />
                            entire webpage when something <br />
                            changes, it compares the Virtual DOM <br />
                            with the real DOM and updates only <br />
                            the necessary parts, making apps <br />
                            faster and more efficient.</p>
                    </div>

                    <div className='text-center border-5 border-[#61DAFB] rounded-3xl p-5'>
                        <img className='mx-auto' src={about03} alt="" />
                        <h6>JSX (JavaScript XML)</h6>
                        <p>React uses JSX, a syntax extension <br />
                            that lets you write HTML-like code <br />
                            within JavaScript. This makes it easier <br />
                            to visualize and build UI structures <br />
                            while leveraging JavaScript’s power.</p>
                    </div>

                    <div className='text-center border-5 border-[#61DAFB] rounded-3xl p-5'>
                        <img className='mx-auto' src={about04} alt="" />
                        <h6>Unidirectional Data Flow</h6>
                        <p>Data in React flows in one direction <br />
                            (from parent to child components), <br />
                            making it predictable and easier to <br />
                            debug compared to two-way data <br />
                            binding.</p>
                    </div>

                    <div className='text-center border-5 border-[#61DAFB] rounded-3xl p-5'>
                        <img className='mx-auto' src={about05} alt="" />
                        <h6>State and Props</h6>
                        <p>State: Manages dynamic data within a <br />
                            component. Props: Passes data from <br />
                            one component to another, keeping <br />
                            components reusable and <br />
                            independent.</p>
                    </div>

                    <div className='text-center border-5 border-[#61DAFB] rounded-3xl p-5'>
                        <img className='mx-auto' src={about06} alt="" />
                        <h6>Rich Ecosystem</h6>
                        <p>React integrates seamlessly with tools <br />
                            like Redux (for state management), <br />
                            React Router (for navigation), and <br />
                            frameworks like Next.js (for server-side <br />
                            rendering), enhancing its capabilities.</p>
                    </div>
                </div>
            </section>

            {/* section 5 */}

            <section className='bg-[#61DAFB] text-center dark:bg-zinc-900 text-white'>
            <div className='container mx-auto py-10'>
                <h3 className='text-3xl font-bold'>Getting Started</h3>
                <p className='my-8'>To start with React, you need Node.js installed. <br />
                    Then, create a new project using this command.</p>
                
                <img className='mx-auto' src={reactinstall} alt="" />
            </div>                           
            </section>

            {/* section 6 */}

            <CTA/>

        </div>
    </div>
    )
}

export default About