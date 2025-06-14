export interface UserDTO  {
    id: string
    username: string 
    fullname: string | null
    provider: string | null
    role: string
}

export interface CreateUserPayload {
    username: string
    fullname: string | null
    password: string
    role: string
}


export enum EnumUser {
    User = 'user',
    Admin = 'admin',
    includes = "includes"
}