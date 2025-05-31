import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <>
      <nav >
        <Link href='/'>home</Link>
        <Link href='/about'>about</Link>
        <Link href='/blog'>blog</Link>
        <Link href='/contact'>contact</Link>
      </nav>
    </>
  )
}

export default Navbar
