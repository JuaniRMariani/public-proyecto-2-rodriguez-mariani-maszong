import { Product } from "../products/types";
import { UserDTO } from "../users/types";

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Order  {
    id: string
    code: string
    userId?: string
    clientEmail?: string
    totalPrice: number
    status: string
    createdAt: Date
    user?: UserDTO
    products: CartItem[]
}

export interface CartItemPayload {
    productId: string;
    quantity: number;
}

export interface CreateOrderPayload  {
    code: string
    userId?: string
    clientEmail: string
    createdAt: Date
    products: CartItemPayload[]
    totalPrice: number
    status: string
}


