import { Product } from "../products/types";
import { UserDTO } from "../users/types";

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Order  {
    total: number;
    items: never[];
    id: string
    code: string
    user: UserDTO
    createdAt: string
    products: CartItem[]
    totalPrice: number
    status: string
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


