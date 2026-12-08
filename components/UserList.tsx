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
        return <p className='text-zinc-500 text-center text-4xl'>Loading Staff......</p>
    }

    if (userList.length === 0) {
        return <p className='text-zinc-500'>No Staff Came Back</p>
    }














  return (
    <ul className='space-y-10 grid grid-cols-2 ml-90'>
           {
             userList.map((user) => (
                
                 <li key={user.name} className='flex justify-center items-center just gap-3 rounded-sm border border-zinc-200 bg-white px-4 py-3 w-170 h-100'>

                    <Image 
                            src="/avatar-placeholder.jpg"
                            alt="Default Avatar"
                            width={612}
                            height={612}
                            className='h-50 w-50 rounded-sm'
                    
                    
                    />
                 <div className='grid mr-40'>
                  <span className='font-bold text-zinc-900'>{user.name}</span>
                  <span className='font-medium text-zinc-900'>{user.email}</span>
                  <span className='font-medium text-zinc-900'>{user.company.name}</span>
                </div>


                 </li>
             ))









           }
    </ul>
  )
}

export default UserList