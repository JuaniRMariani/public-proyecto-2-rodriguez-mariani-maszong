import OrderForm from "@/features/orders/components/orderForm";
import { getAllProducts } from "@/features/products/actions";
import { ProductDTO } from "@/features/products/types";

export default async function ProductPage(){
    const products: ProductDTO[] = await getAllProducts();

    return (
        <div>
            <OrderForm products={products}/>
        </div>
    );
}