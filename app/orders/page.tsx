import { getAllOrders } from "@/features/orders/actions";
import OrderList from "@/features/orders/components/ordersList";
import { OrderDTO } from "@/features/orders/types";

export default async function OrdersPage(){
    const rawOrders = await getAllOrders();
    const orders: OrderDTO[] = rawOrders.map((order: any) => ({
        ...order,
        user: {
            ...order.user,
            username: order.user.username ?? "",
            role: order.user.role ?? "",
        },
    }));

    return (
        <div>
            <OrderList orders={orders}/>
        </div>
    );
}