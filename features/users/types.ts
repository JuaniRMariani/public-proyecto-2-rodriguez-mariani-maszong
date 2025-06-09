export interface User  {
    id: string
    name: string | null
    email: string
    provider: string | null
}

export interface CreateUserPayload {
    name: string
    email: string
    password: string
}
