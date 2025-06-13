import OrderForm from "@/features/orders/components/orderForm";
import { getAllProducts } from "@/features/products/actions";
import { Product } from "@/features/products/types";

export default async function ProductPage(){
    const products: Product[] = await getAllProducts();

    return (
        <div>
            <OrderForm products={products}/>
        </div>
    );
}