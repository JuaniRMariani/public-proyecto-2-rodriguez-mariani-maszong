"use server"

import bcrypt from "bcryptjs";
import { CreateUserInput, UpdateUserInput } from "./schema";
import { prisma } from "@/lib/prisma"
import { EnumUser } from "./types";

export const getAllUsers = async() => {
    return await prisma.user.findMany();
}

export const getUserById = async(id: string) => {
    return await prisma.user.findUnique({
        where: { id },
    })
}

export const createUser = async (newUser: CreateUserInput) => {
    const hashedPassword = await bcrypt.hash(newUser.password, 11)
    if(newUser.username === 'admin')
    {
        newUser.role = EnumUser.Admin;
    }
    const userRole = newUser.role && Object.values(EnumUser).includes(newUser.role as EnumUser) ? newUser.role : 'user'

    return await prisma.user.create({
        data:{
            username: newUser.username,
            name: newUser.name,
            email: newUser.email || null,
            password: hashedPassword,
            role: userRole,
            provider: newUser.provider || 'credentials',
        }
    })
}

export const updateUser = async (id: string, userToUpdate: UpdateUserInput) => {
    return await prisma.user.update({
        where: {id},
        data: userToUpdate,
    })
}

export const deleteUser = async (id: string) => {
    return await prisma.user.delete({
        where: {id},
    })
}

