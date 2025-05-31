import { deleteProductController, getProductController, updateProductController } from "@/features/products/productController";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest, { params } : { params: { id: string } }){
    const { id } = params
    getProductController(id)
}

export async function PUT(req: NextRequest, { params } : { params: { id: string } }){
    const body = await req.json();
    const { id } = params;
    updateProductController(id, body)
}

export async function DELETE(req: NextRequest, { params } : { params: { id: string } }){
    const { id } = params
    deleteProductController(id)
}