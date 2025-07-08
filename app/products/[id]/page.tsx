
import ProductDetails from "@/components/pages/ProductPage";
import { getProduct } from "@/features/products/actions";
import { ProductDTO } from "@/features/products/types";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage( {params}: PageProps ) {
    
    const {id} = await params;
    const product: ProductDTO = await getProduct(id);
    
    return (
        <div>
            <ProductDetails product={product}/>
        </div>
    );
}