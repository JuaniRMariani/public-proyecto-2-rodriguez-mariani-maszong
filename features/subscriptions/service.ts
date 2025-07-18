"use server"

import { prisma } from "@/lib/prisma"

export const getSubscription = async(endpoint: string) => {
    return await prisma.pushSubscription.findUnique({
          where: { endpoint }
    });
}

export const createSubscription = async (newSubscription: any) => {
    return await prisma.pushSubscription.create({
        data:{
            endpoint: newSubscription.endpoint,
            expirationTime: newSubscription.expirationTime ? newSubscription.expirationTime : null,
            p256dh: newSubscription.keys.p256dh,
            auth: newSubscription.keys.auth,
            createdAt: new Date(),
            user: {
                connect: { id: newSubscription.userId }
            }
        }
    })
}

export const deleteSubscription = async (endpoint: string) => {
    return await prisma.pushSubscription.delete({
        where: {endpoint},
    })
}

