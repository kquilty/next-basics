import { redirect } from "next/dist/client/components/navigation";
import { revalidatePath } from "next/dist/server/web/spec-extension/revalidate";

// DB connection
import { neon } from '@neondatabase/serverless';
const sql = neon(`${process.env.DATABASE_URL}`);

export default function CreateBlogPost() {
    return (
        <div>
            Create a new blog post here.
            <form action={createPost} className="new-blog-post-form">
                <input type="text" name="title" placeholder="Title" required/>
                <textarea name="content" placeholder="Content" required></textarea>
                <button type="submit">Create Post</button>
            </form>
        </div>
    );
}

export async function createPost(formData: FormData) {
    'use server'
    const title = formData.get('title')
    const content = formData.get('content')

    if (!title || !content || typeof title !== 'string' || typeof content !== 'string') {
        throw new Error('Invalid form data')
    }

    //save to DB
    await sql`INSERT INTO blogs (title, content) VALUES (${title}, ${content});`

    revalidatePath('/blogs')
    redirect('/blogs')
}