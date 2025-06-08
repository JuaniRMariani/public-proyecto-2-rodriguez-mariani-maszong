import { z } from "zod"

export const createUserSchema = z.object({
    name: z.string().min(1, "The name has to ve completed"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "The password must have at least 6 characters")
})

export type CreateUserInput = z.infer<typeof createUserSchema>

export const updateUserSchema = z.object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    password: z.string().min(6).optional()
})

export type UpdateUserInput = z.infer<typeof updateUserSchema>