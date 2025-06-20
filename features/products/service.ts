'use server'

import { CreateProductInput, UpdateProductInput } from "./schema";
import { prisma } from "@/lib/prisma"

export const getProducts = async() => {
    return await prisma.product.findMany({
        select: {
            id: true,
            name: true,
            brand: true,
            category: true,
            price: true,
            stock: true,
            image: true,
            description: true,
            details: true,
            // createdAt: true
        }
    })
}

export const getProduct = async(id: string) => {
    return await prisma.product.findUnique({
        where: { id },
    })
}

export const createProduct = async (newProduct: CreateProductInput) => {

    return await prisma.product.create({
        data:{
            name: newProduct.name,
            brand: newProduct.brand,
            category: newProduct.category,
            price: newProduct.price,
            stock: newProduct.stock,
            image: newProduct.image,
            description: newProduct.description,
            details: newProduct.details
        }
    })
}

export const updateProduct = async (id: string, productToUpdate: UpdateProductInput) => {
    return await prisma.product.update({
        where: {id},
        data: productToUpdate,
    })
}

export const deleteProduct = async (id: string) => {
    return await prisma.product.delete({
        where: {id},
    })
}

