export interface Product  {
    id: string
    name?: string
    brand?: string
    category?: string
    price?: number
    stock?: number
    image?: string
    description?: string
    details?: string
}

export interface CreateProductPayload {
    name?: string
    brand: string
    category: string
    price?: number
    stock?: boolean
    image?: string
    description?: string
    details?: string
}

