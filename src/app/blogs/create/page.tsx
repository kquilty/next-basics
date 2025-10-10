export default function CreateBlogPost() {
    return (
        <div>
            Create a new blog post here.
            <form className="new-blog-post-form">
                <input type="text" placeholder="Title"/>
                <textarea placeholder="Content"></textarea>
                <button type="submit">Create Post</button>
            </form>
        </div>
    );
}