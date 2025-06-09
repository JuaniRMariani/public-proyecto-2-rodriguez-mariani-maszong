import { getAllUsers } from "@/features/users/actions";
import UserList from "@/features/users/components/usersList";
import { User } from "@/features/users/types";

export default async function usersPage(){
    const users: User[] = await getAllUsers();

    return (
        <div>
            <UserList users={users}/>
        </div>
    );
}