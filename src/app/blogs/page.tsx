import Link from "next/link";
import { Suspense } from "react";

export default async function DashboardHomepage() {


    return (
        <div>
            Here are the blog posts:
            <Suspense fallback={<LoadingSkeleton />}>
                <BlogList />
            </Suspense>
        </div>
    );
}

async function BlogList() {

    //simulate delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const data = await fetch('https://api.vercel.app/blog')
    const posts = await data.json()

    console.log(posts);

    return (
        <div>
            <ul>
                {posts.map((post: BlogPost) => (
                    <li key={post.id}>
                        <Link href={`/blogs/${post.id}`}>{post.title}</Link>
                    </li>
                ))}
            </ul>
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

function LoadingSkeleton() {
    return (
        <div style={{ color: 'lightgray' }}>
            Fetching blog posts...
        </div>
    );
}