"use client"

import { Order } from "../types";

interface OrdersListProps {
    orders: Order[];
}

const ordersList = ({ orders }: OrdersListProps) => {
    if (!orders || orders.length === 0) {
        return <p>No Orders available.</p>;
    }
    return (
        <ul>
            {orders.map((order) => (
                <li key={order.id}>
                    <strong>Code:</strong> {order.code} <br />
                    <strong>Username:</strong> {order.user.name} <br />
                    <strong>Date:</strong> {order.createdAt} <br />
                    <strong>Total Price:</strong> ${order.totalPrice.toFixed(2)} <br />
                    <strong>Status:</strong> {order.status} <br />
                    <strong>Products:</strong>
                    <ul>
                        {order.products.map((item) => (
                            <li key={item.product.id}>
                                {item.product.name} (x{item.quantity}) - ${item.product.price.toFixed(2)}
                            </li>
                        ))}
                    </ul>

                </li>
            ))}
        </ul>
    );
}

export default ordersList;