import Link from "next/dist/client/link";
import React from "react";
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
                        Dashboard Menu
                    </div>
                    <div>
                        <div><Link href="/dashboard">Dashboard Home</Link></div>
                        <div><Link href="/dashboard/settings">Settings</Link></div>
                        <div><Link href="/dashboard/profile">Profile</Link></div>
                        <div><Link href="/dashboard/blogs">Blogs</Link></div>
                    </div>
                </div>
                <div>
                    {children}
                </div>
            </div>
        </>
    );
}
