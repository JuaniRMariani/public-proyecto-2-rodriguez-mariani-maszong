"use client"

import { UserDTO } from "../types";

interface UsersListProps {
    users: UserDTO[]
}

const UsersList = ({ users }: UsersListProps) => {

    return (
        <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name}
                        <br />
                        {user.email}
                    </li>
                ))}
        </ul>
    );
}

export default UsersList;