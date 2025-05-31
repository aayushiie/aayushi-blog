import React from 'react'

const Footer = () => {
  const date = new Date()
  return (
    <div>
      <footer>
        <div className='border w-[50vw] border-white h-2'></div>
        <div>
          <div>View posts by tag</div>
          <div>
            <button>#technical</button>
            <button>#personal</button>
            <button>#learning</button>
            <button>#work</button>
            <button>#musing</button>
            <button>#advice</button>
            <button>#events</button>
          </div>
        </div>
        <div>&copy; {date.getFullYear()} Aayushi Singh &lt;3</div>
      </footer>
    </div>
  )
}

export default Footer
