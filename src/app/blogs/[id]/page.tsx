export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
    const { id } = await params

    if (isNaN(Number(id))) {
        console.log("Invalid Blog ID Format:", id);
        return <div>Invalid Blog ID Format</div>;
    }

    // Fetch the blog
    const data = await fetch('https://api.vercel.app/blog/' + id)
    const post = await data.json()
    

    console.log("Fetched Blog Post:", post);

    // if post.error exists, it means the blog post was not found
    if (post.error) {
        return <div>Blog Post Not Found</div>;
    }

    return (
        <div>
            <div>{post.title}</div>
            <div>Author: {post.author}</div>
            <div>Date: {post.date}</div>
            <div>Category: {post.category}</div>
            <div>{post.content}</div>
        </div>
    );
}