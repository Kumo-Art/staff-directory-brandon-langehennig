// `use client` allows us to put this data on the page
"use client";

// these imports are for enabling use of each of these in this file
import { getUsers } from '@/lib/users'; // -->  this is getting the getUsers function which is our fetch
import { Users } from '@/types/user' // ----------> this grabs our interface
import  { useEffect, useState } from 'react' // ----------------------->  this allows us to use `useEffect` and `useState`
import Image from "next/image"; // -------------> this grabs an image for use

const UserList = () => {

    const [userList, setUserList] = useState<Users[]>([]); // this is using useState to set the users on the page to empty on load
    const [loading, setLoading] = useState(true); // this is using useState to set loading to true
    

    useEffect(() => {
         const loadUsers = async () => {
            const data = await getUsers(); // <------------------this function is for loading the list of users it awaits the getUsers function then it overrides the setUserList so that the users appear

            setUserList(data);
            setLoading(false); // ------------------- this sets loading to false which gets rid of the Loading Staff.......... on line 29
         }

         loadUsers(); // this is calling the loadUsers function
    }, []);


    if (loading) {
        return <p className='text-zinc-500 text-center text-4xl'>Loading Staff......</p> // this shows on page when loading = true
    }

    if (userList.length === 0) {
        return <p className='text-zinc-500'>No Staff Came Back</p> // this shows on the page when no data returned
    }













// this section returns HTML specifically an unordered list/ cards with our information on them, styled how specified with tailwind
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

export default UserList // this exports userList component for use in page.tsx