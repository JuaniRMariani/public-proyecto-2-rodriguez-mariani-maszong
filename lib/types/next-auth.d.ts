import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            name?: string | null
            email?: string | null
            image?: string | null
            role?: string | null
        }
    }
    interface User {
        role?: string | null
    }
}
