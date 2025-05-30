import bcrypt from "bcryptjs";
import { CreateUserInput, UpdateUserInput } from "./userSchema";
import { prisma } from "@/lib/prisma"

export const getUsers = async() => {
    return await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            provider: true
        }
    })
}

export const getUser = async(id: Number) => {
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

export const updateUser = async (id: Number, userToUpdate: UpdateUserInput) => {
    return await prisma.user.update({
        where: {id},
        userToUpdate,
    })
}

export const deleteUser = async (id: Number) => {
    return await prisma.user.delete({
        where: {id},
    })
}

