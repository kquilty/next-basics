export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const blog_id = String(slug);

    if (isNaN(Number(blog_id))) {
        return <div>Invalid Blog ID Format</div>;
    }

    //TODO:
    //const post = await getPost(blog_id)
    
    return (
        <div>
            I am blog #{blog_id}.
        </div>
    );
}