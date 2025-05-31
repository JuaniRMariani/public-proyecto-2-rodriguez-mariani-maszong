import { z } from "zod"

export const createProductSchema = z.object({
    name: z.string().min(1, "The name has to be completed"),
    brand: z.string().min(1, "The brand has to be completed"),
    category: z.string().min(1, "The category has to be completed"),
    price: z.number().min(0, "The price must be a positive number"),
    stock: z.number().min(0, "The stock must be a positive number").optional(),
    image: z.string().url("Invalid image URL").optional(),
    description: z.string().min(1).optional(),
    details: z.string().min(1).optional()
})

export type CreateProductInput = z.infer<typeof createProductSchema>

export const updateProductSchema = z.object({
    name: z.string().min(1).optional(),
    brand: z.string().min(1).optional(),
    category: z.string().min(1).optional(),
    price: z.number().min(0, "The price must be a positive number").optional(),
    stock: z.number().min(0, "The stock must be a positive number").optional(),
    image: z.string().url("Invalid image URL").optional(),
    description: z.string().min(1).optional(),
    details: z.string().min(1).optional()
})

export type UpdateProductInput = z.infer<typeof updateProductSchema>