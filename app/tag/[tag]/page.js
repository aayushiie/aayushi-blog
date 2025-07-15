import { client } from '../../../tina/__generated__/client'
import Navbar from '@/app/components/Navbar';
import Link from 'next/link';

export async function generateStaticParams() {
    try {
        const posts = await client.queries.postConnection({
            sort: "date"
        });

        const allTags = new Set();
        posts.data.postConnection.edges.forEach(post => {
            if (post.node.tag) {
                post.node.tag.forEach(tag => allTags.add(tag));
            }
        });

        return Array.from(allTags).map(tag => ({
            tag: encodeURIComponent(tag)
        }));
    } catch (error) {
        console.error('Error generating static params for tags:', error);
        return [];
    }
}

export default async function TagPage({ params }) {
    const { tag } = params;

    const posts = await client.queries.postConnection({
        sort: "date",
        filter: {
            tag: {
                in: [tag]
            }
        }
    })

    const filteredPosts = posts.data.postConnection.edges

    return (
        <>
            <Navbar />
            <div className='border w-full md:border-white md:m-6 mx-0 my-6 border-gray-600'></div>
            <h2 className="text-gray-500 font-bold text-xl flex justify-center m-6">Posts tagged with "{decodeURIComponent(tag)}"</h2>
            <div className="flex flex-col gap-6">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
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
                ) : (
                    <div>No posts found for tag "{decodeURIComponent(tag)}"</div>
                )}
            </div>
        </>
    )
}
