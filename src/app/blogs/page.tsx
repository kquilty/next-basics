import Link from "next/link";
import { Suspense } from "react";
import { Blog } from "../../interfaces/general_interfaces";

// DB connection
import { neon } from '@neondatabase/serverless';
const sql = neon(`${process.env.DATABASE_URL}`);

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
    //await new Promise((resolve) => setTimeout(resolve, 2000));


    // Fetch blogs from external API (example)
    //
    //      const data = await fetch('https://api.vercel.app/blog')
    //      const blogs = await data.json()
    //      console.log(blogs);
    //


    // Fetch blogs from DB
    const result = await sql`SELECT * FROM blogs`;

    if (result.length === 0) {
        return <div>There are no posts yet.</div>;
    }

    const blogs: Blog[] = result.map((row) => ({
        id: Number(row.id),
        title: String(row.title),
        content: String(row.content),
    }));


    return (
        <div>
            <ul>
                {blogs.map((blog: Blog) => (
                    <li key={blog.id} className="blog-list-item">
                        <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}


function LoadingSkeleton() {
    return (
        <div style={{ color: 'lightgray' }}>
            Fetching blog posts...
        </div>
    );
}