import { authorizeController } from "@/features/auth/controller"
import { AuthenticationError } from "@/lib/errors"
import CredentialsProvider from "next-auth/providers/credentials"
import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import Google from "next-auth/providers/google"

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
            if (account && account.provider === "google" && profile && profile.email) {
                const existingUser = await prisma.user.findUnique({
                    where: { email: profile.email },
                });
                if (!existingUser) {
                    await prisma.user.create({
                        data: {
                            email: profile.email,
                            fullname: profile.name, // Mapea "name" a "fullname"
                            provider: "google",
                            role: "user",
                        },
                    });
                }
            }
            return true;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.role = typeof token.role === "string" ? token.role : null;
            }
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
}