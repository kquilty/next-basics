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
                        <div><a href="/dashboard">Dashboard Home</a></div>
                        <div><a href="/dashboard/settings">Settings</a></div>
                        <div><a href="/dashboard/profile">Profile</a></div>
                    </div>
                </div>
                <div>
                    {children}
                </div>
            </div>
        </>
    );
}
