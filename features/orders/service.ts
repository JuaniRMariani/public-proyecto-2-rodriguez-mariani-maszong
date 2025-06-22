'use server'

import { CreateOrderInput } from "./schema";
import { prisma } from "@/lib/prisma"

export const getOrders = async() => {
    const orders = await prisma.order.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    provider: true
                }
            },
            products: {
                select: {
                    quantity: true,
                    product: true
                }
            }
        },
    })

    return orders.map(order => ({
        ...order,
        createdAt: order.createdAt.toISOString(), 
        // products: order.products.map(product => ({
        //     id: product.product.id,
        //     name: product.product.name,
        //     brand: product.product.brand,
        //     price: product.product.price,   
        //     image: product.product.image,
        //     description: product.product.description,
        //     category: product.product.category,
        //     stock: product.product.stock,
        //     details: product.product.details,
        //     quantity: product.quantity
        // })),
    }));
}

export const getOrder = async(id: string) => {
    return await prisma.order.findUnique({
        where: {
        id: id // string (UUID)
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    provider: true
                }
            },
            products: {
                include: { 
                    product: true // Incluye los detalles del producto
                },
                select: {
                    quantity: true,
                }
            }
        }
    })
}

export const createOrder = async (newOrder: CreateOrderInput) => {

    return await prisma.order.create({
        data:{
            code: newOrder.code,
            ...(newOrder.userId
                ? {
                    user: {
                        connect: { id: newOrder.userId }
                    }
                }
                : {}),
            clientEmail: newOrder.clientEmail,
            totalPrice: newOrder.totalPrice,
            status: newOrder.status,
            products: {
                create: newOrder.products.map(product => ({
                    product: {
                        connect: { id: product.productId }
                    },
                    quantity: product.quantity
                }))
            }
        },
        include: {
            products: {
                include: { 
                    product: true 
                }
            }
        }
    })
}

// export const updateOrder = async (id: string, orderToUpdate: UpdateOrderInput) => {
//     return await prisma.order.update({
//         where: {id},
//         data: {
//             status: orderToUpdate.status,
//             totalPrice: orderToUpdate.totalPrice,
//             products: {
//                 create: orderToUpdate.products.map(product => ({
//                     product: {
//                         connect: { id: product.productId }
//                     },
//                     quantity: product.quantity
//                 }))
//             }
//         },
//         include: {
//             products: {
//                 include: { 
//                     product: true 
//                 }
//             }
//         }
//     })
// }

export const deleteOrder = async (id: string) => {
    return await prisma.order.delete({
        where: {id},
    })
}

