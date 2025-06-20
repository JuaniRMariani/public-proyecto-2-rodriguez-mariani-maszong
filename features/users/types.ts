import { Order } from "../orders/types"

export interface UserDTO  {
    id: string
    username: string 
    name: string | null
    email: string | null
    provider: string | null
    role: string
    orders?: Order[]
    createdAt: Date
}

export interface CreateUserPayload {
    username: string
    name: string | null
    password: string
    email: string | null
    provider?: string
    role?: string
    orders?: Order[]
}

export interface UpdateUserPayload {
    username?: string
    name?: string | null
    password?: string
    email?: string | null
    provider?: string
    role?: string
    orders?: Order[]
}


export enum EnumUser {
    User = 'user',
    Admin = 'admin',
    includes = "includes"
}