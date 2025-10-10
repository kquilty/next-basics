import { neon } from '@neondatabase/serverless';
import { Blog } from "@/interfaces/general_interfaces";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
    const { id } = await params

    // error check
    if (isNaN(Number(id))) {
        console.log("Invalid Blog ID Format:", id);
        return <div>Invalid Blog ID Format</div>;
    }

    // Fetch the blog
    const post = await getPost(id);

    // error check
    if (!post) {
        return <div>Blog post not found.</div>;
    }

    return (
        <div>
            <div>{post.title}</div>
            <div>{post.content}</div>
        </div>
    );
}

async function getPost(id: string): Promise<Blog | false> {
    
    // Fetch blogs from external API (example)
    //      const data = await fetch('https://api.vercel.app/blog/' + id)
    //      const post = await data.json()
    
    // Fetch blog from DB
    const sql = neon(`${process.env.DATABASE_URL}`);
    const result = await sql`SELECT * FROM blogs WHERE id = ${id};`;
    const blog = result[0];

    if (!blog) {
        return false;
    }

    return {
        id: Number(blog.id),
        title: String(blog.title),
        content: String(blog.content),
    };
}