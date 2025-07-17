"use client"

import { useState, useEffect } from "react"
import OrdersTable from "@/components/admin/orders-table"
import { getAllOrders } from "@/features/orders/actions"
import { toast } from "sonner"
import { OrderDTO } from "@/features/orders/types"
import { checkPermissionStateAndAct, notificationUnsupported, registerAndSubscribe, sendWebPush, unsubscribe } from "../../Push"
import { Button } from "@/components/ui/button"
import LoadingSpinner from "@/components/ui/loading-spinner"
import LoadingOverlay from "@/components/ui/loading-overlay"


export default function AdminDashboard() {
  const [deleteSomething, setDeleteSomething] = useState<string>("")

  const [orders, setOrders] = useState<OrderDTO[]>([])
  const [isLoadingOrders, setIsLoadingOrders] = useState(true)
  const [orderError, setOrderError] = useState(null)

  const [unsupported, setUnsupported] = useState<boolean>(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);

  useEffect(() => {
    const isUnsupported = notificationUnsupported();
    setUnsupported(isUnsupported);
    if (isUnsupported) {
      return;
    }
    checkPermissionStateAndAct(setSubscription);
  }, []);


  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      setIsLoadingOrders(true)
      setOrderError(null)
      const ordersData = await getAllOrders()
      setOrders(
        ordersData.map((order: any) => ({
          ...order,
          userId: order.userId === null ? undefined : order.userId,
        }))
      );
    } catch (error: any) {
      console.error("Error loading orders:", error)
      setOrderError(error.message || "Failed to load orders")
      toast.error(error.message || "Failed to load orders")
    } finally {
      setIsLoadingOrders(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your ClimbGear store</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button
              disabled={unsupported}
              variant={
                unsupported
                ? 'default'
                : subscription
                  ? 'destructive'
                  : 'default'
              }
              onClick={
                subscription 
                  ? () => unsubscribe(setSubscription) 
                  : () => registerAndSubscribe(setSubscription)
              }>
              {unsupported
                ? 'Notifications Unsupported'
                : subscription
                  ? 'Disable Notifications'
                  : 'Allow Notifications'
              }
            </Button>
              {unsupported
                ? 'Notifications Unsupported'
                : subscription
                  ? 'Notifications Allowed'
                  : 'Notifications Disabled'
              }
            </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Orders Management</h2>
          {isLoadingOrders ? (
            <LoadingSpinner text="Loading orders..." />
          ) : orderError ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-600">Error: {orderError}</p>
              <button
                onClick={loadOrders}
                className="mt-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : (
            <OrdersTable
              orders={orders}
            />
          )}
        </div>
        <LoadingOverlay isLoading={deleteSomething !== ""} message={`Deleting ${deleteSomething}...`} />
      </div>
    </div>
  )
}
