import React from 'react'
import CTAlogo from '/img/react-cta-logo.png'
function CTA() {
    return (
        <section className='container mx-auto text-center'>

            <img className='mx-auto' src={CTAlogo} alt="" />

            <h3 className='text-4xl font-bold'>Welcome to the React community</h3>
            <p className='my-5'>You’re not alone. Two million developers from all over the world visit <br />
                the React docs every month. React is something that people and <br />
                teams can agree on.
            </p>

            <a className='bg-[#61DAFB] text-black px-15 py-2 rounded-full inline-block mb-10'href="#">Get started</a>

        </section>
    )
}

export default CTA