'use server'

import * as orderService from "./service"
import { ValidationError } from "@/lib/errors";
import { CreateOrderPayload } from "./types";
import { createOrderSchema } from "./schema";
import { OrderDTO } from "./types";

export async function getAllOrders () {
    const orders = await orderService.getOrders()
    if(!orders){
        throw new ValidationError("No orders found", 404);
    }
    return allOrdersToDTO(orders);
}
    
export async function getOrder (id: string) {
    const order = await orderService.getOrder(id)
    if(!order){
        throw new ValidationError("Invalid order", 400);
    }
    return orderToDTO(order);
}

export async function createOrder (orderData: CreateOrderPayload) {
    const requestToOrderSchema = createOrderSchema.safeParse(orderData);
    console.log("requestToOrderSchema", JSON.stringify(requestToOrderSchema));

    if (!requestToOrderSchema.success) {
        throw new ValidationError(requestToOrderSchema.error.message, 400);
    }
    const newOrder = await orderService.createOrder(requestToOrderSchema.data);

    return orderToDTO(newOrder);
}

// export async function updateorder(id: string, orderData: UpdateOrderInput) {
//     const requestToOrderSchema = updateOrderSchema.safeParse(orderData);
//     if(!requestToorderSchema.success){
//         throw new ValidationError("Error when update a order", 400);
//     }
//     const updatedOrder = await orderService.updateOrder(id, requestToorderSchema.data);
    
//     return orderToDTO(updatedOrder);
// }

export async function deleteOrder (id: string) {
    const deletedOrder = await orderService.deleteOrder(id);
    if(!deletedOrder){
        throw new ValidationError("Error when deleting an order", 400);
    }
    return orderToDTO(deletedOrder);
}

function orderToDTO(orderData: any): OrderDTO {
    return {
        id: orderData.id,
        code: orderData.code,
        user: orderData.user,
        clientEmail: orderData.clientEmail,
        items: orderData.items,
        totalPrice: orderData.totalPrice,
        status: orderData.status,
        createdAt: orderData.createdAt
    };
}

function allOrdersToDTO(allOrders: any[]): OrderDTO[] {
    return allOrders.map(orderToDTO);
}