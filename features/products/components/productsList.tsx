"use client"

import { Product } from "../types";

interface ProductsListProps {
    products: Product[];
}

const ProductsList = ({ products }: ProductsListProps) => {
    if (!products || products.length === 0) {
        return <p>No products available.</p>;
    }
    return (
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.name}
                    <br />
                    {product.brand}
                    <br />
                    {product.category}
                    <br />
                    {product.price}
                    <br />
                    {product.stock}
                    <br />
                    {product.image && <img src={product.image} alt={product.name || ''} style={{ width: '100px', height: '100px' }} />}
                    <br />
                    {product.description}
                    <br />
                    {product.details}
                </li>
            ))}
        </ul>
    );
}

export default ProductsList;