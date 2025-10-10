import Link from "next/link";

export default async function DashboardHomepage() {

    const data = await fetch('https://api.vercel.app/blog')
    const posts = await data.json()

    console.log(posts);

    return (
        <div>
            <div>
                <ul>
                    {posts.map((post: BlogPost) => (
                        <li key={post.id}>
                            <Link href={`/blogs/${post.id}`}>{post.title}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

interface BlogPost {
    id: number;
    title: string;
    content: string;
    author: string;
    date: string;
    category: string;
}