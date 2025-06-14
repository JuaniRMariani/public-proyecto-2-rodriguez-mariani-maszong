import z from "zod"
import { EnumUser } from "./types"

export const createUserSchema = z.object({
    username: z
            .string()
            .min(3, "Username must be at least 3 characters long ")
            .max(20, "Username can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores."),
    password: z
            .string().min(6, "Password must be at least 6 characters"),
    fullname:z
            .string()
            .optional()
            .max(45, "Name can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Name can only contain letters, numbers, and underscores."),
    role: z.string().optional().default(EnumUser.User).refine(
        (value: EnumUser) => Object.values(EnumUser).includes(value as EnumUser)),
})

export type CreateUserInput = z.infer<typeof createUserSchema>

export const updateUserSchema = z.object({
    username: z
            .string()
            .optional()
            .min(3, "Username must be at least 3 characters long ")
            .max(20, "Username can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores."),
    fullname:z
            .string()
            .optional()
            .max(45, "Name can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Name can only contain letters, numbers, and underscores."),
    password: z.string().min(6).optional()
})

export type UpdateUserInput = z.infer<typeof updateUserSchema>