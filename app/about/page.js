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
          i'm always a little unsure about how to begin talking about myself. starting with my education feels too linear, like it sets a path i have to stay on. but starting with everything else feels like i might come across as scattered. maybe this sits somewhere in between. i've always been a person who describes things in long paragraphs, and i love ocean vuong. those are some of the only constants about me. everything else is changing, so maybe this intro will keep changing too.
        </p>
        <br />
    <p>
    i'm a computer science engineering student, with a minor in applied machine learning in electronics. i'm especially interested in computer vision and biomedical engineering. i've also been writing for over ten years now. it's something that has stayed with me, quietly. some of my work has been published in magazines, and in 2025, i started a literary magazine to create a space for women and gender-expansive people in STEM.
    </p> 
    <br/>
  <p> 
  i like building interactive websites and experimenting with design. i also enjoy analysing data to understand fashion, cinema, and pop culture, and how they shape and reflect the economy. outside of that, i read and watch films and shows, listen to indie rock, alt rock and indie pop, usually while crocheting or designing a random poster. i recently started swimming and it's become one of the few places where my mind actually goes quiet. i also volunteer by teaching workshops and working for sdg4-related initiatives. 
  </p>
  <br/>
    <p>
  but if i had to summarize myself in one sentence: i think i care deeply about creating things. 
    </p>
    <br/>
  
        <h5 className='text-lg font-bold text-gray-500'>about this blog</h5>
        <p>this website is built using next.js with tailwind css, uses tina cms as content manager, and has been deployed with firebase.</p>
      </div>
    </>
  )
}

export default page
