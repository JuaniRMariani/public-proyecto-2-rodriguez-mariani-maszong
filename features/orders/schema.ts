import  z  from "zod"

export const createOrderSchema = z.object({
    code: z.string().min(1, 'Order code is required'),
    userId: z.string().uuid('Invalid user ID').optional(),
    clientEmail: z.string().email('Invalid email address'),
    status: z.string().min(1, 'Status is required'),
    totalPrice: z.number().nonnegative('Total price must be a positive number'),
    items: z.array(
        z.object({
            productId: z.string().uuid('Invalid product ID'),
            quantity: z.number().int().positive('Quantity must be at least 1')
        })
    ).min(1, 'At least one product is required'),
    createdAt: z.date().optional()
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>

// export const updateOrderSchema = z.object({
//     status: z.string().min(1, 'Status is required'),
//     totalPrice: z.number().nonnegative('Total price must be a positive number').optional(),
//     products: z.array(
//         z.object({
//         productId: z.string().uuid('Invalid product ID'),
//         quantity: z.number().int().positive('Quantity must be at least 1')
//         })
//     ).min(1, 'At least one product is required')
// })

// export type UpdateOrderInput = z.infer<typeof updateOrderSchema>