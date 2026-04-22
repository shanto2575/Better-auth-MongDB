'use client'
import { Button, Link } from "@heroui/react";
import {signOut, useSession } from '@/lib/auth-client'

const Navbar = () => {
    const { data, isPending } = useSession()
    if (isPending) {
        return <div>Loading...</div>
    }
    console.log('sesion data is :', data)
    const user=data?.user;
    return (
        <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
            <header className="flex h-16 items-center justify-between px-6">
                <div className="flex items-center gap-3">

                    <p className="font-bold">ACME</p>
                </div>
                <ul className="flex items-center gap-4">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About</Link></li>
                    <li><Link href="/dashboard">Dashboard</Link></li>
                </ul>
                <div>
                    {
                        user ? <> <p>{user.name}</p>
                        <Button onClick={()=>signOut()}>SignOut</Button>
                        </> 
                        : 
                        <>
                        <Link href="/auth/signin">Sign In</Link>
                        </>
                    }
                </div>
            </header>
        </nav>

    )
}

export default Navbar