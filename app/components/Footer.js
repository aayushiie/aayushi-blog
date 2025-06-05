import React from 'react'
import { client } from '../../tina/__generated__/client'

const Footer = async () => {
  const date = new Date()
  
  const posts = await client.queries.postConnection()
  
  const allTags = posts.data.postConnection.edges
    .flatMap(post => post.node.tag || []) 
    .filter((tag, index, array) => array.indexOf(tag) === index) 
    .sort() 

  return (
    <div>
      <footer>
        <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600'></div>
        <div className='flex flex-col items-center gap-3'>
          <div className='text-lg text-gray-500 font-bold'>View posts by tag</div>
          <div className='text-sm flex gap-2 flex-wrap justify-center'>
            {allTags.map(tag => (
              <a 
                key={tag}
                href={`/tag/${encodeURIComponent(tag)}`}
              >
                #{tag}
              </a>
            ))}
          </div>
          <div className='text-sm'>
            &copy; {date.getFullYear()} Aayushi Singh &lt;3
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer