'use server'

import * as productService from "./service"
import { createProductSchema, updateProductSchema, CreateProductInput, UpdateProductInput } from "./schema";
import { ValidationError } from "@/lib/errors";
import { CreateProductPayload } from "./types";

export async function getAllProducts () {
    return await productService.getProducts()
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
        throw new ValidationError("Error when create a Product", 400);
    }
    return await productService.createProduct(requestToProductSchema.data);
}

export async function updateProduct(id: string, productData: UpdateProductInput) {
    const requestToProductSchema = updateProductSchema.safeParse(productData);
    if(!requestToProductSchema.success){
        throw new ValidationError("Error when update a Product", 400);
    }
    return await productService.updateProduct(id, requestToProductSchema.data);
    
}

export async function deleteProductController (id: string) {
    const productDeleted = await productService.deleteProduct(id);
    if(!productDeleted){
        throw new ValidationError("Error when delete a Product", 400);
    }
    return productDeleted;
}