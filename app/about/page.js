import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'

const page = () => {
  return (
    <>
      <Header />
      <Navbar />
      <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600'></div>
      <div>
        <p>
    I like to do a little of everything. I enjoy long conversations and writing sentences that probably could've been shorter. Most days, you'll find me surviving on caffeine, curiosity, and the false belief that everything will eventually make sense.
    </p>
    <br/>
  
        <h5 className='text-lg font-bold text-gray-500'>about this blog</h5>
        <p>this website is built using next.js with tailwind css, uses tina cms as content manager, and has been deployed with firebase.</p>
      </div>
    </>
  )
}

export default page
