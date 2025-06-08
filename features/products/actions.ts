import * as productService from "./service"
import { createProductSchema, updateProductSchema } from "./schema";
import { ValidationError } from "@/lib/errors";

export async function getAllProducts () {
    return await productService.getProducts()
}
    
export async function getProduct (id: string) {
    const product = await productService.getProduct(Number(id))
    if(!product){
        throw new ValidationError("Invalid product", 400);
    }
    return product;
}

export async function createProduct (productData: any) {
    const requestToProductSchema = createProductSchema.safeParse(productData);
    if (!requestToProductSchema.success) {
        throw new ValidationError("Error when create a Product", 400);
    }
    return await productService.createProduct(requestToProductSchema.data);
}

export async function updateProduct(id: string, productData: any) {
    const requestToProductSchema = updateProductSchema.safeParse(productData);
    if(!requestToProductSchema.success){
        throw new ValidationError("Error when update a Product", 400);
    }
    return await productService.updateProduct(Number(id), requestToProductSchema.data);
    
}

export async function deleteProductController (id: string) {
    const productDeleted = await productService.deleteProduct(Number(id));
    if(!productDeleted){
        throw new ValidationError("Error when delete a Product", 400);
    }
    return productDeleted;
}