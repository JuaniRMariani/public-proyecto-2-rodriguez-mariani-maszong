"use client"

import { useState, useEffect } from "react"
import DashboardStats from "@/components/admin/dashboard-stats"
import { getAllUsers } from "@/features/users/actions"
import { getAllProducts } from "@/features/products/actions"
import { getAllOrders } from "@/features/orders/actions"
import { toast } from "sonner"
import { OrderDTO } from "@/features/orders/types"
import { checkPermissionStateAndAct, notificationUnsupported, registerAndSubscribe, unsubscribe } from "../Push"
import { Button } from "@/components/ui/button"
import LoadingSpinner from "@/components/ui/loading-spinner"
import { UserDTO } from "@/features/users/types"
import { ProductDTO } from "@/features/products/types"


export default function AdminDashboard() {
  const [users, setUsers] = useState<UserDTO[]>([])
  const [isLoadingUsers, setIsLoadingUsers] = useState(true)
  const [userError, setUserError] = useState<string | null>(null)

  const [products, setProducts] = useState<ProductDTO[]>([])
  const [isLoadingProducts, setIsLoadingProducts] = useState(true)
  const [productError, setProductError] = useState(null)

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
    loadUsers()
    loadProducts()
    loadOrders()
  }, [])

  const loadUsers = async () => {
    try {
      setIsLoadingUsers(true)
      setUserError(null)
      const usersData = await getAllUsers()
      setUsers(usersData)
    } catch (error: any) {
      console.error("Error loading users:", error)
      setUserError(error.message || "Failed to load users")
      toast.error(error.message || "Failed to load users")
    } finally {
      setIsLoadingUsers(false)
    }
  }

  const loadProducts = async () => {
    try {
      setIsLoadingProducts(true)
      setProductError(null)
      const productsData = await getAllProducts()
      setProducts(productsData)
    } catch (error: any) {
      console.error("Error loading products:", error)
      setProductError(error.message || "Failed to load products")
      toast.error(error.message || "Failed to load products")
    } finally {
      setIsLoadingProducts(false)
    }
  }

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
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Dashboard Stats</h2>
          </div>
          { isLoadingUsers && isLoadingOrders && isLoadingProducts ? (
            <LoadingSpinner text="Loading dashboard stats..." />
          ) : (
            <DashboardStats users={users} products={products} orders={orders} />
          )}
        </div>
      </div>
    </div>
  )
}
