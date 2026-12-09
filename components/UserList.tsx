// `use client` allows us to put this data on the page
"use client";

// these imports are for enabling use of each of these in this file
import { getUsers } from '@/lib/users'; // -->  this is getting the getUsers function which is our fetch
import { Users } from '@/types/user' // ----------> this grabs our interface
import { useEffect, useState } from 'react' // ----------------------->  this allows us to use `useEffect` and `useState`
import Image from "next/image"; // -------------> this grabs an image for use
import UserCard from './UserCard';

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
    <ul className='grid grid-cols-2 gap-10'>
      {
        userList.map((user) => (
          <UserCard key={user.name} name={user.name} email={user.email} company={user.company} />

        ))









      }
    </ul>
  )
}

export default UserList // this exports userList component for use in page.tsx