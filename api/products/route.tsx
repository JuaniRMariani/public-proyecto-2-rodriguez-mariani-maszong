import { getProductsController, createProductController } from "@/features/products/productController";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest){
    return getProductsController();
}

export async function POST(req: NextRequest){
    const body = await req.json()
    return createProductController(body)
}