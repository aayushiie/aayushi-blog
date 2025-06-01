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
        <p>
          i've been thinking about having a blog since middle school. made accounts everywhere—medium, wordpress, you name it—but nothing ever felt right. then in college, i stumbled across cassidy williams' and herman martinus blogs. they were clean, straightforward, honest. and it finally clicked. i'd been overcomplicating it-designs, structure, options, everything. i also love aaron swartz's blog and tim urban's. there's something about blogs that just works. the simplicity of it. the honesty. so here we are—entry one of what i hope becomes something worth reading.
        </p><br />
        <p>
          i study computer science and spend most of my free time making things: websites, small games (nothing too exciting, all very pg-13). i work as writer for digital zines, and write poems and personal essays. i love solving cryptic crosswords and crocheting cute things that i find on my pinterest.
        </p><br />
        <p>
         i love ocean vuong's work. so much so that i've already mentally earmarked my savings as "visit a reading in the us someday." i'm not entirely sure what i want to do with my life yet, but i know i love learning random, sometimes absurd things.
        </p><br />
        <p>
          that's really why this blog exists—to share what i'm learning and thinking about. hopefully you'll find something here worth your time.
        </p><br />
        <p>thank you for reading.</p>
      </div>
    </>
  )
}

export default page
