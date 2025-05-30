import constants from "constants";
import { User } from "./userType";

const USER_URL = "/api/users"

interface CreateUserPayload {
    email: string
    name?: string
    password: string
    provider: string
}

export const fetchUsersApi = async(): Promise<User[]> => {
    const response = await fetch(USER_URL)
    if(!response.ok)
        throw new Error("Error when get all users")
    return response.json();
}

export const fetchUserApi = async(id: string): Promise<User> => {
    const response = await fetch(USER_URL + "/" + {id})
    if(!response)
        throw new Error("Error when trying to create an User")
    return response.json();
}

export const createUserApi = async (data : CreateUserPayload) : Promise<User> => {
    const response = await fetch(USER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    if(!response.ok)
        throw new Error("Error to create an user")

    return response.json();
}

export const updateUserApi = async (id: string, data: CreateUserPayload) : Promise<User> => {
    const response = await fetch(USER_URL + "/" + {id}, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    if(!response.ok)
        throw new Error("Couldn't update the user")
    return response.json();
}

export const deleteUserApi = async (id: string) : Promise<User> => {
    const respose = await fetch(USER_URL + "/" + {id}, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
    })
    if(!respose.ok)
        throw new Error("Couldn't delete that user")
    return respose.json()
}