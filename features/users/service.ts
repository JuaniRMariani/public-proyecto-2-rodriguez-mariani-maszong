"use server"

import bcrypt from "bcryptjs";
import { CreateUserInput, UpdateUserInput } from "./schema";
import { prisma } from "@/lib/prisma"

export const getAllUsers = async() => {
    return await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            provider: true
        }
    })
}

export const getUserById = async(id: string) => {
    return await prisma.user.findUnique({
        where: { id },
    })
}

export const createUser = async (newUser: CreateUserInput) => {
    const hashedPassword = await bcrypt.hash(newUser.password, 11)

    return await prisma.user.create({
        data:{
            name: newUser.name,
            email: newUser.email,
            password: hashedPassword,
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

