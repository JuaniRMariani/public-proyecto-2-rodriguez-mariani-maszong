"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Package, ShoppingCart, TrendingUp, Plus } from "lucide-react"
import AdminHeader from "@/components/admin/admin-header"
import DashboardStats from "@/components/admin/dashboard-stats"
import UsersTable from "@/components/admin/users-table"
import ProductsTable from "@/components/admin/products-table"
import OrdersTable from "@/components/admin/orders-table"
import ProductForm from "@/components/admin/product-form"
import UserForm from "@/components/admin/user-form"

// Mock data
const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "customer",
    status: "active",
    createdAt: "2024-01-15",
    orders: 5,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "customer",
    status: "active",
    createdAt: "2024-01-20",
    orders: 3,
  },
  {
    id: 3,
    name: "Admin User",
    email: "admin@climbgear.com",
    role: "admin",
    status: "active",
    createdAt: "2024-01-01",
    orders: 0,
  },
]

const mockProducts = [
  {
    id: 1,
    name: "Dynamic Climbing Rope 60m",
    price: 189.99,
    category: "Ropes",
    stock: 25,
    status: "active",
    createdAt: "2024-01-10",
  },
  {
    id: 2,
    name: "Climbing Harness Pro",
    price: 79.99,
    category: "Harnesses",
    stock: 15,
    status: "active",
    createdAt: "2024-01-12",
  },
  {
    id: 3,
    name: "Quickdraw Set (6 pack)",
    price: 119.99,
    category: "Hardware",
    stock: 8,
    status: "low_stock",
    createdAt: "2024-01-14",
  },
]

const mockOrders = [
  {
    id: 1,
    customerName: "John Doe",
    customerEmail: "john@example.com",
    total: 269.98,
    status: "completed",
    items: 2,
    createdAt: "2024-01-25",
  },
  {
    id: 2,
    customerName: "Jane Smith",
    customerEmail: "jane@example.com",
    total: 189.99,
    status: "processing",
    items: 1,
    createdAt: "2024-01-26",
  },
  {
    id: 3,
    customerName: "Mike Johnson",
    customerEmail: "mike@example.com",
    total: 79.99,
    status: "shipped",
    items: 1,
    createdAt: "2024-01-24",
  },
]

export default function AdminDashboard() {
  const [users, setUsers] = useState(mockUsers)
  const [products, setProducts] = useState(mockProducts)
  const [orders] = useState(mockOrders)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showProductForm, setShowProductForm] = useState(false)
  const [showUserForm, setShowUserForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [editingUser, setEditingUser] = useState(null)

  const handleAddProduct = (productData: any) => {
    const newProduct = {
      id: products.length + 1,
      ...productData,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setProducts([...products, newProduct])
    setShowProductForm(false)
  }

  const handleEditProduct = (productData: any) => {
    setProducts(products.map((p) => (p.id === editingProduct?.id ? { ...p, ...productData } : p)))
    setEditingProduct(null)
    setShowProductForm(false)
  }

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleAddUser = (userData: any) => {
    const newUser = {
      id: users.length + 1,
      ...userData,
      createdAt: new Date().toISOString().split("T")[0],
      orders: 0,
    }
    setUsers([...users, newUser])
    setShowUserForm(false)
  }

  const handleEditUser = (userData: any) => {
    setUsers(users.map((u) => (u.id === editingUser?.id ? { ...u, ...userData } : u)))
    setEditingUser(null)
    setShowUserForm(false)
  }

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your ClimbGear store</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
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

              <ProductsTable
                products={products}
                onEdit={(product) => {
                  setEditingProduct(product)
                  setShowProductForm(true)
                }}
                onDelete={handleDeleteProduct}
              />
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

              <UsersTable
                users={users}
                onEdit={(user) => {
                  setEditingUser(user)
                  setShowUserForm(true)
                }}
                onDelete={handleDeleteUser}
              />
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Orders Management</h2>
              <OrdersTable orders={orders} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
