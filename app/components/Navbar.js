'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Navbar = () => {
  const pathname = usePathname()
  const [currentPath, setCurrentPath] = useState('')

  useEffect(() => {
    setCurrentPath(pathname)
  }, [pathname])

  return (
    <nav className='flex gap-2 justify-center m-6'>
      <Link 
        className={currentPath === '/' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/'>home</Link>
      <p>//</p>
      <Link 
        className={currentPath === '/about' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/about'>about</Link>
      <p>//</p>
      <Link 
        className={currentPath === '/blog' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/blog'>blog</Link>
      <p>//</p>
      <Link 
        className={currentPath === '/contact' ? 'text-[#F59300] font-bold' : 'text-white no-underline'} 
        href='/contact'>contact</Link>
    </nav>
  )
}

export default Navbar
