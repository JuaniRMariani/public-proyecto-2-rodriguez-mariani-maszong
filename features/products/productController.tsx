import { NextResponse } from "next/server";
import * as productService from "./productService"
import { createProductSchema, updateProductSchema } from "./productSchema";

export const getProductsController = async () => {
    const products = await productService.getProducts()
    return NextResponse.json(products)
}

export const getProductController = async (id: string) => {
    const product = await productService.getProduct(Number(id))
    if(!product){
        return NextResponse.json({error: "Invalid Product"}, {status: 400})
    }
    return NextResponse.json(product)
}

export const createProductController = async (productData: any) => {
    const requestToProductSchema = createProductSchema.safeParse(productData)
    if (!requestToProductSchema.success) {
        return NextResponse.json({error: "Error when create a new Product"}, {status: 400})
    }
    const newProduct = await productService.createProduct(requestToProductSchema.data)
    return NextResponse.json(newProduct)
}

export const updateProductController = async (id: string, productData: any) => {
    const requestToProductSchema = updateProductSchema.safeParse(productData)
    if(!requestToProductSchema.success){
        return NextResponse.json({error: "Error when update an Product"}, {status: 400})
    }
    const updatedProduct = await productService.updateProduct(Number(id), requestToProductSchema.data)
    return NextResponse.json(updatedProduct)
}

export const deleteProductController = async (id: string) => {
    const product = await productService.deleteProduct(Number(id))
    if(!product){
        return NextResponse.json({error: "Invalid Product to delete"}, {status: 400})
    }
    return NextResponse.json(product);
}