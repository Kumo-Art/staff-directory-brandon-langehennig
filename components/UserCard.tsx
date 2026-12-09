import Image from "next/image";

interface UserCardProps {
    name: string;
    email: string;
    company: {name: string};
}


const UserCard = ({name, email, company}: UserCardProps) => {
  return (
  <li className='flex justify-center  items-center rounded-sm border border-zinc-900 bg-white px-4 py-3 max-w-170'>

                    <Image 
                            src="/avatar-placeholder.jpg"
                            alt="Default Avatar"
                            width={612}
                            height={612}
                            className='h-50 w-50 rounded-sm'
                    
                    
                    />
                 <div className='grid mr-40'>
                  <span className='font-bold text-zinc-900'>{name}</span>
                  <span className='font-medium text-zinc-900'>{email}</span>
                  <span className='font-medium text-zinc-900'>{company.name}</span>
                </div>


                 </li>
  )
}

export default UserCard