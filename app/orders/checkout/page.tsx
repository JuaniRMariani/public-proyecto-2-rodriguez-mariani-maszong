import CheckoutPage from "@/components/checkout";
import { getAllProducts } from "@/features/products/actions";
import { Product } from "@/features/products/types";

export default async function ProductPage(){
    const products: Product[] = await getAllProducts();

    return (
        <div>
            <CheckoutPage/>
        </div>
    );
}