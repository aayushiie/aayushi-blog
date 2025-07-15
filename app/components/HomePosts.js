import { client } from "../../tina/__generated__/client"
import Link from "next/link"

export default async function HomePosts() {
  const posts = await client.queries.postConnection({
    sort: "date",
    last: 5
  })

  const recentPosts = posts.data.postConnection.edges
  if (!recentPosts) return <div>No posts found</div>

  return (
    <>
      <div
        className="text-gray-500 font-bold text-xl flex justify-center m-6">
        Read most recent posts
      </div>
      <div className="flex flex-col gap-6">
        {recentPosts?.map((post) => (
          <div key={post.node._sys.filename}>
            <Link
              href={`/blogpost/${post.node._sys.filename}`}
              className='text-xl font-semibold'>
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
        ))}
      </div>
    </>
  )
}
