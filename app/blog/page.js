import { client } from "../../tina/__generated__/client"

export default async function Blog() {
  // Fetch data directly in the component
  const posts = await client.queries.postConnection({
    sort: "date"
  })

  const allPosts = posts.data.postConnection.edges

  return (
    <div>
      <h1>All Blog Posts</h1>
      {allPosts?.map((post) => (
        <div key={post.node._sys.filename}>
          <h2>{post.node.title}</h2>
          <p>{post.node.date}</p>
          <p>Tags: {post.node.tag?.join(", ")}</p>
          <a href={`/blogpost/${post.node._sys.filename}`}>
            Read full post
          </a>
        </div>
      )) || <div>No posts found</div>}
    </div>
  )
}