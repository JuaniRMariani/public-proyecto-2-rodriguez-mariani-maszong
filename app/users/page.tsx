import { getAllUsers } from "@/features/users/actions";
import UserList from "@/features/users/components/usersList";
import { UserDTO } from "@/features/users/types";

export default async function usersPage(){
    const users: UserDTO[] = await getAllUsers();

    return (
        <div>
            <UserList users={users}/>
        </div>
    );
}