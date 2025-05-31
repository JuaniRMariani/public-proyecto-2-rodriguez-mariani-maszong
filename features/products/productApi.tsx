import constants from "constants";
import { Product } from "./productType";

const PRODUCT_URL = "/api/products"

interface CreateProductPayload {
    name?: string
    brand: string
    category: string
    price?: number
    stock?: boolean
    image?: string
    description?: string
    details?: string
}

export const fetchProductsApi = async(): Promise<Product[]> => {
    const response = await fetch(PRODUCT_URL)
    if(!response.ok)
        throw new Error("Error when get all products")
    return response.json();
}

export const fetchProductApi = async(id: string): Promise<Product> => {
    const response = await fetch(PRODUCT_URL + "/" + {id})
    if(!response)
        throw new Error("Error when trying to create an product")
    return response.json();
}

export const createProductApi = async (data : CreateProductPayload) : Promise<Product> => {
    const response = await fetch(PRODUCT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    if(!response.ok)
        throw new Error("Error to create an product")

    return response.json();
}

export const updatepProductApi = async (id: string, data: CreateProductPayload) : Promise<Product> => {
    const response = await fetch(PRODUCT_URL + "/" + {id}, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    if(!response.ok)
        throw new Error("Couldn't update the product")
    return response.json();
}

export const deleteProductApi = async (id: string) : Promise<Product> => {
    const response = await fetch(PRODUCT_URL + "/" + {id}, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
    })
    if(!response.ok)
        throw new Error("Couldn't delete the product")
    return response.json()
}