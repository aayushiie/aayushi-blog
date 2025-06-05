import React from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import Navbar from '../components/Navbar'

const Contact = () => {
  return (
    <>
      <Header />
      <Navbar />
      <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600'></div>
      <div className='flex flex-col justify-center items-center gap-2'>
        <Link href='https://www.tumblr.com/aayushiie?source=share' target='_blank'>tumblr</Link>
        <Link href='https://github.com/aayushiie' target='_blank'>github</Link>
        <Link href='https://www.linkedin.com/in/aayushi-singh-883959308' target='_blank'>linkedin</Link>
      </div>
    </>
  )
}

export default Contact