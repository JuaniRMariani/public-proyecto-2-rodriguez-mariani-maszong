import { CreateProductInput, UpdateProductInput } from "./productSchema";
import { prisma } from "@/lib/prisma"

export const getProducts = async() => {
    return await prisma.Product.findMany({
        select: {
            id: true,
            name: true,
            brand: true,
            category: true,
            price: true,
            stock: true,
            image: true,
            description: true,
            details: true
        }
    })
}

export const getProduct = async(id: number) => {
    return await prisma.Product.findUnique({
        where: { id },
    })
}

export const createProduct = async (newProduct: CreateProductInput) => {

    return await prisma.Product.create({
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

export const updateProduct = async (id: number, ProductToUpdate: UpdateProductInput) => {
    return await prisma.Product.update({
        where: {id},
        ProductToUpdate,
    })
}

export const deleteProduct = async (id: number) => {
    return await prisma.Product.delete({
        where: {id},
    })
}

