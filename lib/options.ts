import { authorizeController } from "@/features/auth/controller"
import { AuthenticationError } from "@/lib/errors"
import CredentialsProvider from "next-auth/providers/credentials"
import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"

export const options: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: 'Username', type: 'text', placeholder:'your username' },
                password: {  label: 'Password', type: 'password', placeholder:'your password' },
            },
            async authorize(credentials){
                try{
                    return await authorizeController(credentials);
                }catch(error: any){
                    throw new AuthenticationError(error.message, 400)
                }
            },
        }),
    ],
    session: {
        strategy: "jwt",
        maxAge: 60 * 60,
    },
    callbacks: {
        async session({ session, user }: { session: any; user: any }) {
            session.user.role = user.role;
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
}