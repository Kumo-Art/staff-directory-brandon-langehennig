"use client";
import { getUsers } from '@/lib/users';
import { Users } from '@/types/user'
import  { useEffect, useState } from 'react'
import Image from "next/image";

const UserList = () => {

    const [userList, setUserList] = useState<Users[]>([]);
    const [loading, setLoading] = useState(true);
    

    useEffect(() => {
         const loadUsers = async () => {
            const data = await getUsers();

            setUserList(data);
            setLoading(false);
         }

         loadUsers();
    }, []);


    if (loading) {
        return <p className='text-zinc-500'>Loading Staff......</p>
    }

    if (userList.length === 0) {
        return <p className='text-zinc-500'>No Staff Came Back</p>
    }














  return (
    <ul className='space-y-2'>
           {
             userList.map((user) => (
                 <li key={user.name} className='flex items-center gap-3 rounded-sm border border-zinc-200 bg-white px-4 py-3'>

                    <Image 
                            src="/avatar-placeholder.jpg"
                            alt="Default Avatar"
                            width={612}
                            height={612}
                            className='h-10 w-10 rounded-sm'
                    
                    
                    />
                 
                  <span className='font-medium text-zinc-900'>{user.name}</span>
                  <span className='font-medium text-zinc-900'>{user.email}</span>
                  <span className='font-medium text-zinc-900'>{user.company.name}</span>



                 </li>
             ))









           }
    </ul>
  )
}

export default UserList