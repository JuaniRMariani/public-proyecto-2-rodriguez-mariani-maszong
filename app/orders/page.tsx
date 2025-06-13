import { getAllOrders } from "@/features/orders/actions";
import OrderList from "@/features/orders/components/ordersList";
import { Order } from "@/features/orders/types";

export default async function OrdersPage(){
    const orders: Order[] = await getAllOrders() ;

    return (
        <div>
            <OrderList orders={orders}/>
        </div>
    );
}