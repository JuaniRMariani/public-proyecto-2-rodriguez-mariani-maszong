"use server"

import * as userService from "./service"
import { ValidationError } from "@/lib/errors";
import { SubscriptionDTO } from "./types";


export async function getSubscription (endpoint: string){
    const subscription = await userService.getSubscription(endpoint);
    return subscription ? subscriptionToDTO(subscription) : null;
}

export async function createSubscription (subscriptionData: any){
    // const requestToUserSchema = createUserSchema.safeParse(userData)
    // if (!requestToUserSchema.success) {
    //     throw new ValidationError(requestToUserSchema.error.message, 400);
    // }
    const newSubscription = await userService.createSubscription(subscriptionData);

    return subscriptionToDTO(newSubscription);

}

export async function deleteSubscription (endpoint: string) {
    const subscriptionDeleted = await userService.deleteSubscription(endpoint)
    if(!subscriptionDeleted){
        throw new ValidationError("Error when deleting Subscription", 400);
    }

    return subscriptionToDTO(subscriptionDeleted);
}

function subscriptionToDTO(subscriptionData: any): SubscriptionDTO {
    return {
        id: subscriptionData.id,
        endpoint: subscriptionData.endpoint,
        expirationTime: subscriptionData.expirationTime,
        keys: {
          p256dh: subscriptionData.p256dh,
          auth: subscriptionData.auth
        },
        createdAt: subscriptionData.createdAt
    };
}

