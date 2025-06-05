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
        <p>if there's anything that i've accomplished in this life then that's textual blabbering.</p>
        <br />
        <p>i study computer science, love poetry, and enjoy writing, solving cryptic crosswords, crocheting, animating, and reading in my free time. i like making software, developing websites, coding pg-13 games, and struggling with everything else.</p>
        <br />
        <h5>currently leaning</h5>
        <ul>
          <li>italian</li>
          <li>ML, DL</li>
          <li>DSA :'(</li>
        </ul>
        <h5>about this blog</h5>
        <p>this website is built using next.js with tailwind css for styling, and uses tina cms as content manager, and has been deployed with firebase.</p>
      </div>
    </>
  )
}

export default page
