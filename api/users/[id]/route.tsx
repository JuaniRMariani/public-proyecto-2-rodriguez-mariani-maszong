import { deleteUserController, getUserController, updateUserController } from "@/features/users/userController";
import { NextRequest } from "next/server";


export async function PUT(req: NextRequest, { params } : { params: { id: string } }){
    const body = await req.json();
    const { id } = params;
    updateUserController(id, body)
}

export async function DELETE(req: NextRequest, { params } : { params: { id: string } }){
    const { id } = params
    deleteUserController(id)
}

export async function GET(req: NextRequest, { params } : { params: { id: string } }){
    const { id } = params
    getUserController(id)
}