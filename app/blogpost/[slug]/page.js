import { client } from "../../../tina/__generated__/client"
import { TinaMarkdown } from "tinacms/dist/rich-text"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"

export async function generateStaticParams() {
  const posts = await client.queries.postConnection()
  return posts.data.postConnection.edges.map((post) => ({
    slug: post.node._sys.filename.replace(".md", ""),
  }))
}

export default async function BlogPost({ params }) {
  let { slug } = params
  const post = await client.queries.post({
    relativePath: `${slug}.md`,
  })

  return (
    <div>
      <Navbar />
      <div className="border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600"></div>

      <div className="my-6">
        <h1 className="text-3xl font-semibold">{post.data.post.title}</h1>
        <p className="text-sm my-1 text-gray-400 italic">
          &gt;&gt;
          {new Date(post.data.post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          &lt;&lt;
        </p>
        <p className="text-sm text-gray-400">
          #
          {post.data.post.tag?.map((tag, index) => (
            <span key={tag}>
              <Link href={`/tag/${encodeURIComponent(tag)}`}>{tag}</Link>
              {index < post.data.post.tag.length - 1 && " #"}
            </span>
          ))}
        </p>
      </div>

      <div
  className="
    text-base leading-relaxed
    [&_p]:mb-6
    [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-4
    [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3
    [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:mt-6 [&_h4]:mb-2
    [&_h5]:text-base [&_h5]:font-semibold [&_h5]:mt-5 [&_h5]:mb-1
    [&_ul]:list-disc [&_ul]:ml-6 [&_ul>li]:mb-2
    [&_ol]:list-decimal [&_ol]:ml-6 [&_ol>li]:mb-2
    [&_blockquote]:border-l-4 [&_blockquote]:border-gray-400 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_blockquote]:my-6
    [&_code]:text-sm [&_code]:px-1.5 [&_code]:py-1 [&_code]:rounded [&_code]:font-mono [&_code]:text-green-400
    [&_pre]:text-sm [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:my-6 [&_pre]:font-mono
    [&_pre_code]:text-gray-200
    [&_pre_code]:[color:inherit]
    [&_pre_code]:[--kw-color:#ff7b72]
    [&_pre_code]:[--str-color:#a5d6ff]
    [&_pre_code]:[--com-color:#8b949e]
    [&_pre]:bg-[#06080a]
    [&_em]:!italic [&_i]:!italic
    [&_strong]:font-bold [&_b]:font-bold
    [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-[#F59300] [&_a]:decoration-2
  "
>

        <TinaMarkdown content={post.data.post.body} />
      </div>
    </div>
  )
}
