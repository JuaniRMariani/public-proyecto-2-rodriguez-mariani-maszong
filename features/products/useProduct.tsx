import { useEffect, useState } from "react"; 
import { Product, CreateProductPayload } from "./productType"
import { createProductApi, fetchProductsApi } from "./productApi";

export function useProduct(){
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchProductsApi().then((productsData: Product[]) => {
            setProducts(productsData)
            setLoading(false)
        })
    }, [])

    const addProduct = async (product: CreateProductPayload) => {
        const newProduct = await createProductApi(product)
        setProducts((prevProduct) => [...prevProduct, newProduct])
    }

    return {products, loading, addProduct}
}
