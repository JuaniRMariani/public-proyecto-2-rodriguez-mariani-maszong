"use server"

import * as userService from "./service"
import { createUserSchema, updateUserSchema } from "./schema";
import { ValidationError } from "@/lib/errors";
import { CreateUserPayload, UserDTO } from "./types";

export async function getAllUsers ()  {
    const allUsers =  await userService.getAllUsers();
    return allUsersToDTO(allUsers);
}

export async function getUser (id: string) {
    const user = await userService.getUserById(id)
    if(!user){
        throw new ValidationError("Invalid user", 400);
    }
    return userToDTO(user);
}

export async function createUser (userData: CreateUserPayload){
    const requestToUserSchema = createUserSchema.safeParse(userData)
    if (!requestToUserSchema.success) {
        throw new ValidationError(requestToUserSchema.error.message, 400);
    }
    const newUser = await userService.createUser(requestToUserSchema.data);

    return userToDTO(newUser);

}

export async function updateUser (id: string, userData: any) {
    const requestToUserSchema = updateUserSchema.safeParse(userData)
    if(!requestToUserSchema.success){
        throw new ValidationError("Error when updating new User", 400);
    }
    const updatedUser =  await userService.updateUser(id, requestToUserSchema.data);

    return userToDTO(updatedUser);
}

export async function deleteUser (id: string) {
    const userDeleted = await userService.deleteUser(id)
    if(!userDeleted){
        throw new ValidationError("Error when deleting new User", 400);
    }

    return userToDTO(userDeleted);
}

function userToDTO(userData: any): UserDTO {
    return {
        id: userData.id,
        username: userData.username, 
        name: userData.fullname,
        email: userData.email || null,
        provider: userData.provider,
        role: userData.role
    };
}

function allUsersToDTO(allUsers: any[]): UserDTO[] {
    return allUsers.map(userToDTO);
}