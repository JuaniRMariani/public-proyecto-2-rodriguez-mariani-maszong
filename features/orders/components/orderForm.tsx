"use client"

import { useState } from "react";
import { CartItem, CreateOrderPayload } from "../types"
import { createOrder } from "../actions";
import { UserDTO } from "@/features/users/types";
import { Product } from "@/features/products/types";

const user: UserDTO = {
    id: "4fe7b48d-7934-4e1a-b348-d1f079f5eb56",
    name: "pepas",
    email: "pepa@gmail.com",
    provider: "",
    username: "",
    role: ""
};

interface OrderFormProps {
    products: Product[];
    onSuccess?: () => void;
};

const orderForm = ({ onSuccess, products }: OrderFormProps) => {
    const [code, setCode] = useState("");
    const [totalPrice, setTotalPrice] = useState(0);
    const [status, setStatus] = useState("PENDING");
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const [selectedProductId, setSelectedProductId] = useState<string>("");
    const [quantity, setQuantity] = useState<number>(1);

    const addToCart = () => {
        const product = products.find(p => p.id === selectedProductId);
        if (!product) return;

        const existingItemIndex = cartItems.findIndex(item => item.product.id === product.id);
        let newCart;

        if (existingItemIndex !== -1) {
            newCart = [...cartItems];
            newCart[existingItemIndex].quantity += quantity;
        } else {
            newCart = [...cartItems, { product, quantity }];
        }

        setCartItems(newCart);
        setTotalPrice(newCart.reduce((sum, item) => sum + item.product.price * item.quantity, 0));
        setQuantity(1);
        setSelectedProductId("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const orderData: CreateOrderPayload = {
                userId: user.id,
                code,
                createdAt: new Date(),
                products: cartItems.map(item => ({
                    productId: item.product.id,
                    quantity: item.quantity
                })),
                totalPrice,
                status
            }

            await createOrder(orderData);
            onSuccess?.();
        } catch (error) {
            console.error("Error when creating an order frontend", error)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium">Código</label>
                <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="input"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium">Precio Total</label>
                <input
                    type="number"
                    value={totalPrice}
                    readOnly
                    className="input bg-gray-100"
                />
            </div>

            <div>
                <label className="block text-sm font-medium">Estado</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="input"
                >
                    <option value="PENDING">Pendiente</option>
                    <option value="COMPLETED">Completado</option>
                    <option value="CANCELED">Cancelado</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium">Agregar Producto</label>
                <select
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="input"
                >
                    <option value="">Seleccionar producto</option>
                    {products.map((product) => (
                        <option key={product.id} value={product.id}>
                            {product.name} - ${product.price.toFixed(2)}
                        </option>
                    ))}
                </select>
                <input
                    type="number"
                    value={quantity}
                    min={1}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="input mt-1"
                />
                <button type="button" onClick={addToCart} className="bg-blue-500 text-white px-4 py-1 rounded mt-2">
                    Agregar al carrito
                </button>
            </div>

            {cartItems.length > 0 && (
                <div className="border p-2 rounded">
                    <h3 className="font-semibold mb-2">Carrito:</h3>
                    <ul className="list-disc pl-4">
                        {cartItems.map((item) => (
                            <li key={item.product.id}>
                                {item.product.name} x {item.quantity} (${item.product.price * item.quantity})
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <button type="submit" className="bg-amber-500 text-black px-4 py-2 rounded">
                Crear Pedido
            </button>
        </form>
    );
};

export default orderForm;
