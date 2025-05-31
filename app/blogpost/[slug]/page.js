import { client } from "../../../tina/__generated__/client" 
import { TinaMarkdown } from "tinacms/dist/rich-text" // Add this import

export async function generateStaticParams() {
    const posts = await client.queries.postConnection()
    return posts.data.postConnection.edges.map((post) => ({
        slug: post.node._sys.filename.replace('.md', '')
    }))
}

export default async function BlogPost({ params }) {
    let { slug } = params
    const post = await client.queries.post({
        relativePath: `${slug}.md`
    })
    return (
        <div>
            <h1>{post.data.post.title}</h1>
            <div>{post.data.post.date}</div>
            <div>{post.data.post.tag?.join(", ")}</div>
            <TinaMarkdown content={post.data.post.body} /> {/* Fixed this line */}
        </div>
    )
}