import { getUsersController, createUserController } from "@/features/users/userController";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest){
    return getUsersController();
}

export async function POST(req: NextRequest){
    const body = await req.json()
    return createUserController(body)
}