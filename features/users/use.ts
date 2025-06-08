import { useEffect, useState } from "react"; 
import { getUsers, createUser } from "./service"
import { User } from "./types"
import { CreateUserInput } from "./schema";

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
