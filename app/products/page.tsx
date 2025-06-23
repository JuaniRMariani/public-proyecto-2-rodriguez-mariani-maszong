import { getAllProducts } from "@/features/products/actions";
import ProductList from "@/features/products/components/productsList";
import { ProductDTO } from "@/features/products/types";

export default async function ProductsPage(){
    const products: ProductDTO[] = await getAllProducts();

    return (
        <div>
            <ProductList products={products}/>
        </div>
    );
}