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
            <div style={{ fontWeight: 'bold', fontSize: '24px' }}>{post.title}</div>
            <div
                style={{
                    background: "#fff",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
                    borderRadius: "12px",
                    padding: "24px",
                    marginTop: "16px",
                    maxWidth: "700px",
                    marginLeft: "auto",
                    marginRight: "auto",
                }}
            >
                {post.content}
            </div>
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