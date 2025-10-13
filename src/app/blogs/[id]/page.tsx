import { Blog } from "@/interfaces/general_interfaces";

// DB connection
import { neon } from '@neondatabase/serverless';
const sql = neon(`${process.env.DATABASE_URL}`);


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
            <div className="blog-post-details">
                <div className="blog-post-details-title">
                    {post.title}
                </div>
                <div className="blog-post-details-content">
                    {post.content}
                </div>
            </div>

            <br />
            <center>
                <a href={`/blogs/delete?id=${post.id}`} style={{ color: '#940000ff'}}>delete</a>
            </center>
        </div>
    );
}

async function getPost(id: string): Promise<Blog | false> {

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