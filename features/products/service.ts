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
            createdAt: true
        }
    })
}

export const getProductsByPage = async(page: number, limit: number, searchTerm?: string) => {
    const skip = (page - 1) * limit;
    const where = searchTerm ? {
        OR: [
            { name: { contains: searchTerm, mode: 'insensitive' as const } },
            { brand: { contains: searchTerm, mode: 'insensitive' as const } },
            { category: { contains: searchTerm, mode: 'insensitive' as const } }
        ]
    } : {};
    console.log("WHERE:", JSON.stringify(where, null, 2))
    console.log("searchTerm:", JSON.stringify(searchTerm, null, 2))
    
    const [products, total] = await Promise.all([
        prisma.product.findMany({
            where,
            skip,
            take: limit,
            orderBy: { name: 'asc' }
        }),
        prisma.product.count({ where })
    ]);
    console.log("Products SS:", products)
    return { products, total };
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

