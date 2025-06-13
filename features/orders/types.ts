import { Product } from "../products/types";
import { User } from "../users/types";

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Order  {
    id: string
    code: string
    user: User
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
    userId: string
    createdAt: Date
    products: CartItemPayload[]
    totalPrice: number
    status: string
}


