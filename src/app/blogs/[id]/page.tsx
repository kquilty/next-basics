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
    const post = await getPost(id);

    if (post.error) {
        return <div>Failed to load blog: {post.error}</div>;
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

async function getPost(id: string) {
    const data = await fetch('https://api.vercel.app/blog/' + id)
    const post = await data.json()
    //console.log("Fetched Blog Post:", post);
    return post;
}