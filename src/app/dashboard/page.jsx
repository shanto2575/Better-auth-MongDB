import React from 'react'
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

const DashboardPages =async () => {

    const session=await auth.api.getSession({
        headers: await headers()
    })
    console.log('session',session)
    const user=session?.user;
    if(!user){
        redirect('/auth/signin')
        return <div>Place sign in to access the dashborad</div>
    }
    return (
        <div>
            <h2>Dashboard</h2>
        </div>
    )
}

export default DashboardPages
