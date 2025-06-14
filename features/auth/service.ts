import { AuthenticationError } from "@/lib/errors";
import  { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";


export async function validateCredentials(username: string, password: string){
    const user = await prisma.user.findUnique({
        where: { username },
    });

    if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
        throw new AuthenticationError("Invalid password or username", 400);
    }

    return user;
}