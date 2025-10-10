import Link from "next/link";

export default function DashboardHomepage() {
    return (
        <div>
            Blog index.
            <div>
                <Link href="/blogs/123">Go to Blog Post 123</Link>
            </div>
        </div>
    );
}