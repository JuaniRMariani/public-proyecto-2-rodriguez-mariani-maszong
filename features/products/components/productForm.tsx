"use client"

import { useState } from "react";
import { CreateProductPayload } from "../types"
import { createProduct } from "../actions";

interface ProductFormProps {
    onSuccess?: () => void;
};

const ProductForm = ({ onSuccess }: ProductFormProps) =>{

    const [name, setName] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState(0);
    const [stock, setStock] = useState(0);
    const [image, setImage] = useState('');
    const [description, setDescription] = useState('');
    const [details, setDetails] = useState('');


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try{
            const productData: CreateProductPayload = {
                name: name,
                brand: brand,
                category: category,
                price: price,
                stock: stock,
                image: image,
                description: description,
                details: details
            } 

            await createProduct(productData)
            if(onSuccess)
                onSuccess();
        }catch(error){
            console.error("Error when create a product frontend", error)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
                Nombre del Producto
            </label>
            <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Marca   
            </label>
            <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Categoría
            </label>
            <input 
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Precio
            </label>
            <input 
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Stock
            </label>
            <input 
                type="number"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Imagen (URL)
            </label>
            <input 
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Descripción
            </label>
            <input 
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <label className="block">
                Detalles
            </label>
            <input 
                type="text"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="border p-2 rounded w-full"
            />
            <button type="submit" className="bg-amber-500 text-black px-4 rounded">
                Crear Producto
            </button>
        </form>
    );
}

export default ProductForm;