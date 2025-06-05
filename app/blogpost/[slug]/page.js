import { client } from "../../../tina/__generated__/client"
import { TinaMarkdown } from "tinacms/dist/rich-text"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"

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
            <Navbar />
            <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600'></div>
            <div className="my-6">
                <h1 className="text-3xl">{post.data.post.title}</h1>
                <p className="text-sm my-1 text-gray-400 italic">
                    &gt;&gt;{new Date(post.data.post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}&lt;&lt;
                </p>
                <p className="text-sm text-gray-400">
                    #{post.data.post.tag?.map((tag, index) => (
                        <span key={tag}>
                            <Link href={`/tag/${encodeURIComponent(tag)}`}>
                                {tag}
                            </Link>
                            {index < post.data.post.tag.length - 1 && " #"}
                        </span>
                    ))}
                </p>
            </div>
            <TinaMarkdown content={post.data.post.body} />
        </div>
    )
}