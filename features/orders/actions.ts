'use server'

import * as orderService from "./service"
import { ValidationError } from "@/lib/errors";
import { CreateOrderPayload } from "./types";
import { createOrderSchema } from "./schema";

export async function getAllOrders () {
    return await orderService.getOrders()
}
    
export async function getOrder (id: string) {
    const order = await orderService.getOrder(id)
    if(!order){
        throw new ValidationError("Invalid order", 400);
    }
    return order;
}

export async function createOrder (orderData: CreateOrderPayload) {
    const requestToOrderSchema = createOrderSchema.safeParse(orderData);
    console.log("requestToOrderSchema", JSON.stringify(requestToOrderSchema));
    if (!requestToOrderSchema.success) {
        throw new ValidationError(requestToOrderSchema.error.message, 400);
    }
    return await orderService.createOrder(requestToOrderSchema.data);
}

// export async function updateorder(id: string, orderData: UpdateOrderInput) {
//     const requestToOrderSchema = updateOrderSchema.safeParse(orderData);
//     if(!requestToorderSchema.success){
//         throw new ValidationError("Error when update a order", 400);
//     }
//     return await orderService.updateOrder(id, requestToorderSchema.data);
    
// }

export async function deleteOrder (id: string) {
    const orderDeleted = await orderService.deleteOrder(id);
    if(!orderDeleted){
        throw new ValidationError("Error when deleting an order", 400);
    }
    return orderDeleted;
}