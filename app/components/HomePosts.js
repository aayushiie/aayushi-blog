import { client } from "../../tina/__generated__/client" 

export default async function HomePosts() {
  const posts = await client.queries.postConnection({
    sort: "date",
    last: 5
  })

  const recentPosts = posts.data.postConnection.edges
  if (!recentPosts) return <div>No posts found</div>
  return (
    <div>
    <div>Read my most recent posts</div>
      {recentPosts?.map((post) => (
        <div key={post.node._sys.filename}>
          <h3>{post.node.title}</h3>
          <p>{post.node.date}</p>
          <a href={`/blogpost/${post.node._sys.filename}`}>Read more</a>
        </div>
      ))}
    </div>
  )
}