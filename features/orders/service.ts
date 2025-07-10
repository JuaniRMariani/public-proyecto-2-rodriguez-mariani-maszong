'use server'

import { CreateOrderInput } from "./schema";
import { prisma } from "@/lib/prisma"

export const getOrders = async() => {
    return await prisma.order.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    username: true,
                    name: true,
                    email: true,
                    provider: true,
                    role: true,
                    createdAt: true,
                }
            },
            items: {
                select: {
                    quantity: true,
                    product: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })
}

export const getOrder = async(id: string) => {
    return await prisma.order.findUnique({
        where: {
        id: id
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
            items: {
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

    return await prisma.$transaction(async (tx) => {

        // Validar stock para cada producto
        for (const item of newOrder.items) {
            const product = await tx.product.findUnique({
                where: { id: item.productId },
                select: { stock: true, name: true }
            });

            if (!product) {
                throw new Error(`Producto con ID ${item.productId} no encontrado.`);
            }

            if (product.stock < item.quantity) {
                throw new Error(`Stock insuficiente para ${product.name}. Stock actual: ${product.stock}, solicitado: ${item.quantity}`);
            }
        }
        
        // Crear la orden
        const order = await prisma.order.create({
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
                items: {
                    create: newOrder.items.map(item => ({
                        product: {
                            connect: { id: item.productId }
                        },
                        quantity: item.quantity
                    }))
                }
            },
            include: {
                items: {
                    include: { 
                        product: true 
                    }
                }
            }
        });

        // Restar stock
        for (const item of newOrder.items) {
            await tx.product.update({
                where: { id: item.productId },
                data: {
                    stock: {
                        decrement: item.quantity,
                    },
                },
            });
        }

        return order;
    });
};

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

