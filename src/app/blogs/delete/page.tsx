import { redirect } from "next/dist/client/components/navigation";

// DB connection
import { neon } from '@neondatabase/serverless';
const sql = neon(`${process.env.DATABASE_URL}`);

export default async function BlogDeletePage({
        searchParams,
    }: {
        searchParams: Promise<{ [key: string]: string | string[] | undefined }>
    }
) {
    const id = (await searchParams).id

    // error check
    if (isNaN(Number(id))) {
        console.log("Invalid Blog ID Format:", id);
        return <div>Invalid Blog ID Format</div>;
    }

    // Delete the blog
    const result = await sql`DELETE FROM blogs WHERE id = ${id};`;

    if (!result) {
        return <div>Failed to delete blog post.</div>;
    }

    redirect('/blogs')    
}
