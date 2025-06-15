import z from "zod"
import { EnumUser } from "./types"

export const createUserSchema = z.object({
    username: z
            .string()
            .min(3, "Username must be at least 3 characters long ")
            .max(20, "Username can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores."),
    email: z.string().email("Invalid email address").optional(),
    password: z
            .string().min(6, "Password must be at least 6 characters"),
    fullname:z
            .string()
            .max(45, "Name can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Name can only contain letters, numbers, and underscores.")
            .optional(),
    role: z.string().optional().default(EnumUser.User).refine(
        (value: string) => Object.values(EnumUser).includes(value as EnumUser)),
    provider: z.string().optional(),
})

export type CreateUserInput = z.infer<typeof createUserSchema>

export const updateUserSchema = z.object({
    username: z
            .string()
            .min(3, "Username must be at least 3 characters long ")
            .max(20, "Username can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores.")
            .optional(),
    email: z.string().email("Invalid email address").optional(),
    fullname:z
            .string()
            .max(45, "Name can not be longer than 20 characters")
            .regex(/^[a-zA-Z0-9_]+$/, "Name can only contain letters, numbers, and underscores.")
            .optional(),
    password: z.string().min(6).optional(),
    provider: z.string().optional(),
})

export type UpdateUserInput = z.infer<typeof updateUserSchema>