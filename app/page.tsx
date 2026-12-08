import UserList from "@/components/UserList";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1 className="text-center text-6xl m-30 font-bold">Staff Directory</h1>
      <UserList />
    </main>
  );
}
