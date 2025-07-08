'use server'

import * as productService from "./service"
import { createProductSchema, updateProductSchema } from "./schema";
import { ValidationError } from "@/lib/errors";
import { CreateProductPayload, UpdateProductPayload } from "./types";

export async function getAllProducts () {
    return await productService.getProducts()
}
    
export async function getProductsByPage (page: number, limit: number, query?: string) {
    return await productService.getProductsByPage(page, limit, query);
}

export async function getProductsByCategoryByPage (page: number, limit: number, category: string) {
    return await productService.getProductsByPage(page, limit, category);
}

export async function getProduct (id: string) {
    const product = await productService.getProduct(id)
    if(!product){
        throw new ValidationError("Invalid product", 400);
    }
    return product;
}

export async function createProduct (productData: CreateProductPayload) {
    const requestToProductSchema = createProductSchema.safeParse(productData);
    if (!requestToProductSchema.success) {
        throw new ValidationError(requestToProductSchema.error.message, 400);
    }
    return await productService.createProduct(requestToProductSchema.data);
}

export async function updateProduct(id: string, productData: UpdateProductPayload) {
    const requestToProductSchema = updateProductSchema.safeParse(productData);
    if(!requestToProductSchema.success){
        throw new ValidationError(requestToProductSchema.error.message, 400);
    }
    return await productService.updateProduct(id, requestToProductSchema.data);
    
}

export async function deleteProduct (id: string) {
    const productDeleted = await productService.deleteProduct(id);
    if(!productDeleted){
        throw new ValidationError("Error when delete a Product", 400);
    }
    return productDeleted;
}