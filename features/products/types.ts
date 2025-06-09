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

