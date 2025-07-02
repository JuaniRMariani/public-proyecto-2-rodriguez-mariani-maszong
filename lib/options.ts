import { authorizeController } from "@/features/auth/controller"
import { AuthenticationError } from "@/lib/errors"
import CredentialsProvider from "next-auth/providers/credentials"
import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import Google from "next-auth/providers/google"

const isBuild = process.env.SKIP_PRISMA_ADAPTER === "true";

export const options: NextAuthOptions = {
    adapter: isBuild ? undefined : PrismaAdapter(prisma),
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
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }),
    ],
    session: {
        strategy: "jwt",
        maxAge: 60 * 60,
    },
    callbacks: {
        async signIn({ account, profile }) {
            return true;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.role = typeof token.role === "string" ? token.role : null;
                session.user.id = typeof token.id === "string" ? token.id : "";
            }
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.id = user.id;
            }
            return token;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
}