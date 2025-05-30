import { NextResponse } from "next/server";
import * as userService from "./userService"
import { createUserSchema, updateUserSchema } from "./userSchema";

export const getUsersController = async () => {
    const users = await userService.getUsers()
    return NextResponse.json(users)
}

export const getUserController = async (id: string) => {
    const user = await userService.getUser(Number(id))
    if(!user){
        return NextResponse.json({error: "Invalid user"}, {status: 400})
    }
    return NextResponse.json(user)
}

export const createUserController = async (userData: any) => {
    const requestToUserSchema = createUserSchema.safeParse(userData)
    if (!requestToUserSchema.success) {
        return NextResponse.json({error: "Error when create new User"}, {status: 400})
    }
    const newUser = await userService.createUser(requestToUserSchema.data)
    return NextResponse.json(newUser)
}

export const updateUserController = async (id: string, userData: any) => {
    const requestToUserSchema = updateUserSchema.safeParse(userData)
    if(!requestToUserSchema.success){
        return NextResponse.json({error: "Error when update an User"}, {status: 400})
    }
    const updatedUser = await userService.updateUser(Number(id), requestToUserSchema.data)
    return NextResponse.json(updatedUser)
}

export const deleteUserController = async (id: string) => {
    const user = await userService.deleteUser(Number(id))
    if(!user){
        return NextResponse.json({error: "Invalid user to delete"}, {status: 400})
    }
    return NextResponse.json(user);
}