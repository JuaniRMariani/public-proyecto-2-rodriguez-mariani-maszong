"use client"

import { User } from "../types";

interface UsersListProps {
    users: User[]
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