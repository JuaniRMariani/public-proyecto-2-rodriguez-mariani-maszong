import { useEffect, useState } from "react"; 
import { getProducts, createProduct } from "./productService"
import { Product } from "./productType"
import { CreateProductInput } from "./productSchema";

export function useProduct(){
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getProducts().then((productsData: Product[]) => {
            setProducts(productsData)
            setLoading(false)
        })
    }, [])

    const addProduct = async (Product: CreateProductInput) => {
        const newProduct = await createProduct(Product)
        setProducts((prevProduct) => [...prevProduct, newProduct])
    }

    return {products, loading, addProduct}
}
