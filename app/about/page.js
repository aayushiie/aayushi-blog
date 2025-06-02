import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'

const page = () => {
  return (
    <>
      <Header />
      <Navbar />
      <div className='border w-full border-white m-6'></div>
      <div>
        <p>trying to find meaning and make sense of this burning world through coding, writing, and art. i study computer science, i like poetry, and i love creating things.</p>
      </div>
    </>
  )
}

export default page
