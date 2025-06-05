'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Navbar = () => {
  const pathname = usePathname()

  // Avoid rendering until pathname is defined
  if (!pathname) return null

  return (
    <nav className='flex gap-2 justify-center m-6'>
      <Link 
        className={pathname==='/' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/'>home</Link>
      <p>//</p>
      <Link 
        className={pathname==='/about' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/about'>about</Link>
      <p>//</p>
      <Link 
        className={pathname==='/blog' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/blog'>blog</Link>
      <p>//</p>
      <Link 
        className={pathname==='/contact' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/contact'>contact</Link>
    </nav>
  )
}

export default Navbar
