"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Package, ShoppingCart, TrendingUp, Plus, Tag } from "lucide-react"
import DashboardStats from "@/components/admin/dashboard-stats"
import UsersTable from "@/components/admin/users-table"
import ProductsTable from "@/components/admin/products-table"
import OrdersTable from "@/components/admin/orders-table"
import ProductForm from "@/components/admin/product-form"
import UserForm from "@/components/admin/user-form"
import { getAllUsers, createUser, updateUser, deleteUser } from "@/features/users/actions"
import { getAllProducts, createProduct, updateProduct, deleteProduct } from "@/features/products/actions"
import { getAllOrders } from "@/features/orders/actions"
import { toast } from "sonner"
import { CreateUserPayload, UserDTO } from "@/features/users/types"
import { CreateProductPayload, ProductDTO, UpdateProductPayload } from "@/features/products/types"
import { OrderDTO } from "@/features/orders/types"
import { checkPermissionStateAndAct, notificationUnsupported, registerAndSubscribe, sendWebPush } from "../Push"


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

  const [activeTab, setActiveTab] = useState("dashboard")
  const [showProductForm, setShowProductForm] = useState(false)
  const [showUserForm, setShowUserForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<ProductDTO | null>(null)
  const [editingUser, setEditingUser] = useState<UserDTO | null>(null)

  
  
  const [unsupported, setUnsupported] = useState<boolean>(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);
  const [message, setMessage] = useState<string | null>(null);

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
      console.log("Orders data:", ordersData)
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

  const handleAddUser = async (userData:  CreateUserPayload) => {
    try {
      const newUser = await createUser(userData)

      setUsers((prevUsers) => [...prevUsers, newUser])
      setShowUserForm(false)
      toast.success("User created successfully")
    } catch (error: any) {
      console.error("Error creating user:", error)
      toast.error(error.message ||"Failed to create user")
    }
  }

  const handleEditUser = async (userData: UpdateProductPayload) => {
    if (!editingUser) {
      toast.error("No user selected for editing")
      return
    }
    try {
      const updatedUser = await updateUser(editingUser.id, userData)

      setUsers((prevUsers) => prevUsers.map((user) => (user.id === editingUser.id ? updatedUser : user)))
      setEditingUser(null)
      setShowUserForm(false)
      toast.success("User updated successfully")
    } catch (error: any) {
      console.error("Error updating user:", error)
      toast.error(error.message || "Failed to update user")
    }
  }

  const handleDeleteUser = async (id: string) => {
    try {
      await deleteUser(id)
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id))
      toast.success("User deleted successfully")
    } catch (error : any) {
      console.error("Error deleting user:", error)
      toast.error(error.message || "Failed to delete user")
    }
  }

  const handleAddProduct = async (productData: CreateProductPayload) => {
    try {
      const newProduct = await createProduct(productData)
      setProducts((prevProducts) => [
        ...prevProducts,
        { ...newProduct, createdAt: newProduct.createdAt instanceof Date ? newProduct.createdAt : new Date(newProduct.createdAt) }
      ])
      setShowProductForm(false)
      toast.success("Product added successfully")
    } catch (error: any) {
      console.error("Error adding product:", error)
      toast.error(error.message || "Failed to add product")
    }
  }

  const handleEditProduct = async (productData: UpdateProductPayload) => {
    try {
      if (!editingProduct) {
        toast.error("No product selected for editing")
        return
      }
      const updatedProduct = await updateProduct(editingProduct.id, productData)
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === editingProduct.id ? { ...updatedProduct, createdAt: updatedProduct.createdAt instanceof Date ? updatedProduct.createdAt : new Date(updatedProduct.createdAt) } : product
        )
      )
      setEditingProduct(null)
      setShowProductForm(false)
      toast.success("Product edited successfully")
    } catch (error: any) {
      console.error("Error editing product:", error)
      toast.error(error.message || "Failed to edit product")
    }
  }

  const handleDeleteProduct = (id: any) => {
    try{
      deleteProduct(id)
      setProducts(products.filter((product) => product.id !== id))
      toast.success("Product deleted successfully")
    } catch (error: any) {
      console.error("Error deleting product:", error)
      toast.error(error.message || "Failed to delete product")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your ClimbGear store</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Products
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="offers" className="flex items-center gap-2">
              <Tag className="h-4 w-4" />
              Offers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardStats users={users} products={products} orders={orders} />
          </TabsContent>

          <TabsContent value="products">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Products Management</h2>
                <button
                  onClick={() => {
                    setEditingProduct(null)
                    setShowProductForm(true)
                  }}
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2 transition-colors"
                  disabled={isLoadingProducts}
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </div>

              {showProductForm && (
                <ProductForm
                  product={editingProduct}
                  onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
                  onCancel={() => {
                    setShowProductForm(false)
                    setEditingProduct(null)
                  }}
                />
              )}

              {isLoadingProducts ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-2">Loading products...</span>
                </div>
              ) : productError ? (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <p className="text-red-600">Error: {productError}</p>
                  <button
                    onClick={loadProducts}
                    className="mt-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <ProductsTable
                  products={products}
                  onEdit={(product) => {
                    setEditingProduct(product)
                    setShowProductForm(true)
                  }}
                  onDelete={handleDeleteProduct}
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="users">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Users Management</h2>
                <button
                  onClick={() => {
                    setEditingUser(null)
                    setShowUserForm(true)
                  }}
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2 transition-colors"
                  disabled={isLoadingUsers}
                >
                  <Plus className="h-4 w-4" />
                  Add User
                </button>
              </div>

              {showUserForm && (
                <UserForm
                  user={editingUser}
                  onSubmit={editingUser ? handleEditUser : handleAddUser}
                  onCancel={() => {
                    setShowUserForm(false)
                    setEditingUser(null)
                  }}
                />
              )}

              {isLoadingUsers ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-2">Loading users...</span>
                </div>
              ) : userError ? (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <p className="text-red-600">Error: {userError}</p>
                  <button
                    onClick={loadUsers}
                    className="mt-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <UsersTable
                  users={users}
                  onEdit={(user) => {
                    setEditingUser(user)
                    setShowUserForm(true)
                  }}
                  onDelete={handleDeleteUser}
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Orders Management</h2>
              {isLoadingOrders ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-2">Loading orders...</span>
                </div>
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
          </TabsContent>
          <TabsContent value="offers">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Offers Management</h2>
              {isLoadingOrders ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-2">Loading offers...</span>
                </div>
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
                <div>
                  <button
                    disabled={unsupported}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2 transition-colors"
                    onClick={() => registerAndSubscribe(setSubscription)}>
                    {unsupported
                      ? 'Notification Unsupported'
                      : subscription
                        ? 'Notification allowed'
                        : 'Allow notification'}
                  </button>
                  {subscription ? (
                    <>
                      <input
                        placeholder={'Type push message ...'}
                        value={message ?? ''}
                        onChange={e => setMessage(e.target.value)}
                      />
                      <button 
                        onClick={() => sendWebPush(message)}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2 transition-colors"
                      >
                        Test Web Push
                      </button>
                    </>
                  ) : null}
                  
                  <code>
                    {subscription
                      ? JSON.stringify(subscription?.toJSON(), undefined, 2)
                      : 'There is no subscription'}
                  </code>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
