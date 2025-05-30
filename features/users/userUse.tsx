import { useEffect, useState } from "react"; 
import { getUsers, createUser } from "./userService"
import { User } from "./userType"
import { CreateUserInput } from "./userSchema";

export function userUser(){
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getUsers().then((usersData: User[]) => {
            setUsers(usersData)
            setLoading(false)
        })
    }, [])

    const addUser = async (user: CreateUserInput) => {
        const newUser = await createUser(user)
        setUsers((prevUser) => [...prevUser, newUser])
    }

    return {users, loading, addUser}
}
