import * as userService from "./service"
import { createUserSchema, updateUserSchema } from "./schema";
import { ValidationError } from "@/lib/errors";

export async function getAllUsers ()  {
    return await userService.getAllUsers();
}

export async function getUser (id: string) {
    const user = await userService.getUserById(Number(id))
    if(!user){
        throw new ValidationError("Invalid user", 400);
    }
    return user;
}

export async function createUser (userData: any){
    const requestToUserSchema = createUserSchema.safeParse(userData)
    if (!requestToUserSchema.success) {
        throw new ValidationError("Error when creating new User", 400);
    }
    return await userService.createUser(requestToUserSchema.data);
}

export async function updateUser (id: string, userData: any) {
    const requestToUserSchema = updateUserSchema.safeParse(userData)
    if(!requestToUserSchema.success){
        throw new ValidationError("Error when updating new User", 400);
    }
    return await userService.updateUser(Number(id), requestToUserSchema.data);
}

export async function deleteUser (id: string) {
    const userDeleted = await userService.deleteUser(Number(id))
    if(!userDeleted){
        throw new ValidationError("Error when deleting new User", 400);
    }
    return userDeleted;
}