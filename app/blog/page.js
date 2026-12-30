import { client } from "../../tina/__generated__/client"
import Header from "../components/Header"
import Navbar from "../components/Navbar"
import Link from "next/link"

export default async function Blog() {
  const posts = await client.queries.postConnection({
    sort: "date"
  })

  const allPosts = [...(posts.data.postConnection.edges ?? [])]
    .sort((a, b) => new Date(b.node.date) - new Date(a.node.date)) // ✅ newest first

  return (
    <div>
      <Header/>
      <Navbar />
      <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600'></div>
      <h1 className="text-gray-500 font-bold text-xl flex justify-center m-6">All Posts</h1>
      <div className="flex flex-col gap-6">
        {allPosts.length > 0
          ? allPosts.map((post) => (
              <div key={post.node._sys.filename}>
                <Link
                  href={`/blogpost/${post.node._sys.filename}`}
                  className='text-2xl font-semibold'>
                  {post.node.title}
                </Link>
                <p className="text-sm my-1 text-gray-400 italic">
                  &gt;&gt;{new Date(post.node.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}&lt;&lt;
                </p>
                <p className="text-sm text-gray-400">
                  #{post.node.tag?.map((tag, index) => (
                    <span key={tag}>
                      <Link href={`/tag/${encodeURIComponent(tag)}`}>
                        {tag}
                      </Link>
                      {index < post.node.tag.length - 1 && " #"}
                    </span>
                  ))}
                </p>
              </div>
            ))
          : <div>No posts found</div>
        }
      </div>
    </div>
  )
}
