export interface Product  {
    id: string
    name: string | null
    brand: string | null
    category: string | null
    price: number 
    stock: number
    image: string | null
    description: string | null
    details: string | null
    // createdAt: Date
}

export interface CreateProductPayload {
    name: string | null
    brand: string | null
    category: string | null
    price: number
    stock: number
    image: string | null
    description: string | null
    details: string | null
}

export interface UpdateProductPayload {
    name?: string | null
    brand?: string | null
    category?: string | null
    price?: number
    stock?: number
    image?: string | null
    description?: string | null
    details?: string | null
}

