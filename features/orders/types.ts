import { ProductDTO } from "../products/types";
import { UserDTO } from "../users/types";

export interface CartItem {
    product: ProductDTO;
    quantity: number;
}

export interface OrderDTO {
    id: string
    code: string
    user: UserDTO
    clientEmail?: string
    items: CartItem[]
    totalPrice: number
    status: string
    createdAt: Date
}

export interface CartItemPayload {
    productId: string;
    quantity: number;
}

export interface CreateOrderPayload  {
    code: string
    userId?: string
    clientEmail: string
    items: CartItemPayload[]
    totalPrice: number
    status: string
    createdAt: Date
}


