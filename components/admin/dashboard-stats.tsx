"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Package, ShoppingCart, DollarSign, TrendingUp, AlertTriangle, TrendingDown } from "lucide-react"

interface DashboardStatsProps {
  users: any[]
  products: any[]
  orders: any[]
}

export default function DashboardStats({ users, products, orders }: DashboardStatsProps) {

  const currentMonthStart = new Date();
  currentMonthStart.setDate(currentMonthStart.getDate() - 30);
  const currentMonthRevenue = orders
    .filter((o) => o.createdAt >= currentMonthStart)
    .reduce((total, order) => total + (order.totalPrice || 0), 0);

  const lastMonthStart = new Date(currentMonthStart);
  lastMonthStart.setDate(lastMonthStart.getDate() - 30);
  const lastMonthRevenue = orders
    .filter((o) => o.createdAt >= lastMonthStart && o.createdAt < currentMonthStart)
    .reduce((total, order) => total + (order.totalPrice || 0), 0);

  const revenueChangePercent = lastMonthRevenue === 0
    ? currentMonthRevenue > 0 ? 100 : 0
    : ((currentMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100;
  const revenueChangeText = revenueChangePercent >= 0
    ? `+${revenueChangePercent.toFixed(1)}% from last month`
    : `${revenueChangePercent.toFixed(1)}% from last month`;


  const totalRevenue = orders.reduce((total, order) => total + order.totalPrice, 0)
  const orderLastMonth = orders.filter((o) => o.createdAt > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
  const lowStockProducts = products.filter((p) => p.status === "low_stock"  || p.stock < 10)
  const lastWeekUsers = users.filter((u) => u.createdAt > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
              <p className="text-xs text-muted-foreground">
              {lastWeekUsers.length} new users this week
              </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground">{lowStockProducts.length} low stock items</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground">
              {orderLastMonth.length} orders in the last month
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${currentMonthRevenue.toFixed(2)}</div>
            <p className={`text-xs ${revenueChangePercent >= 0 ? "text-green-600" : "text-red-600"}`}>
              {revenueChangePercent >= 0 ? (
                <TrendingUp className="inline h-3 w-3 mr-1" />
              ) : (
                <TrendingDown className="inline h-3 w-3 mr-1" />
              )}
              {revenueChangeText}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest customer orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{order.user?.name || "N/A"}</p>
                    <p className="text-sm text-muted-foreground">{order.createdAt.toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${order.totalPrice}</p>
                    <Badge variant={
                      order.status === "approved" 
                        ? "default" 
                        : order.status === "pending" 
                          ? "warning" 
                          :"destructive"}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alert</CardTitle>
            <CardDescription>Products running low on inventory</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockProducts.length > 0 ? (
                lowStockProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                      <span className="text-sm font-medium">{product.stock} left</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">All products are well stocked!</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
