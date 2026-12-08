import { Users } from "@/types/user";


export const getUsers = async (): Promise<Users[]> => {
    try {

        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
            throw new Error("The users did not come back. Status: " + res.status)
        }

        return await res.json();

    } catch (error) {
        console.log(error);
        return[];
    }
}