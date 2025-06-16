export interface UserDTO  {
    id: string
    username: string 
    name: string | null
    email: string | null
    provider: string | null
    role: string
}

export interface CreateUserPayload {
    username: string
    name: string | null
    password: string
    email: string | null
    provider?: string
    role?: string
}


export enum EnumUser {
    User = 'user',
    Admin = 'admin',
    includes = "includes"
}