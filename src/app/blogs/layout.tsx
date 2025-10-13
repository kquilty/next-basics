import Link from "next/dist/client/link";
import React from "react";
import "../_css/blogs.css";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
        <>
            <div style={{display: 'flex', gap: '20px'}}>
                <div style={{width: '200px', borderRight: '1px solid lightgray', paddingRight: '10px'}}>
                    <div style={{fontWeight: 'bold', marginBottom: '10px', borderBottom: '1px solid lightgray', paddingBottom: '5px', textAlign: 'center'}}>
                        Blog Menu
                    </div>
                    <div className="side-menu">
                        <div><Link href="/blogs">View Posts</Link></div>
                        <div><Link href="/blogs/create">Create New</Link></div>
                    </div>
                </div>
                <div>
                    {children}
                </div>
            </div>
        </>
    );
}
