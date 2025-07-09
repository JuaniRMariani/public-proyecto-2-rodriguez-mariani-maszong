"use client"

import { useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  User,
  Package,
  Calendar,
  Eye,
  Truck,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AuthContext } from "@/context/auth-context"
import { UserDTO } from "@/features/users/types"
import { useSession } from "next-auth/react"
import { getUser } from "@/features/users/actions"
import LoadingOverlay from "@/components/ui/loading-overlay"
import { DialogHeader } from "@/components/ui/dialog"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@radix-ui/react-dialog"
import { OrderDTO } from "@/features/orders/types"


export default function MyAccountPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [ isLoading, setIsLoading ] = useState(true)
  const { isLoggedIn } = useContext(AuthContext)
  const [user, setUser] = useState<UserDTO>()
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<OrderDTO | null>(null)
  const [hasFetchedUser, setHasFetchedUser] = useState(false)

  useEffect(() => {
  const fetchUser = async () => {
    if (!session?.user || hasFetchedUser) return

    setIsLoading(true)
    const data = await getUser(session.user.id)
    console.log("User data fetched:", data)
    setUser(data)
    setIsLoading(false)
    setHasFetchedUser(true)
  }

  fetchUser()
}, [session?.user, hasFetchedUser])

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "default"
      case "processing":
        return "secondary"
      case "shipped":
        return "outline"
      case "cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const handleViewOrder = (order: OrderDTO) => {
    setSelectedOrder(order)
    setShowOrderDetails(true)
  }

  useEffect(() => {

    if (!isLoggedIn) {
      router.push("/?login=true")
    }
  }, [isLoggedIn, router])


  if (!isLoggedIn) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20 border-4 border-white">
              <AvatarImage src="/placeholder.svg" alt={user?.name || user?.username || "User"} />
              <AvatarFallback className="text-2xl bg-white text-green-600">
                {(user?.name || user?.username || "").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user?.name || user?.username}!</h1>
              <p className="text-green-100">Manage your account and track your climbing gear orders</p>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="secondary" className="bg-white/20 text-white">
                  Member since {user?.createdAt?.getFullYear()}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-2">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Orders
            </TabsTrigger>            
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Information */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div>
                      <CardTitle>Profile Information</CardTitle>
                      <CardDescription>Your personal details and contact information</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Username</Label>
                        <p className="px-3 py-2 border rounded text-sm">
                          {user?.username || "—"}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <p className="px-3 py-2 border rounded text-sm">
                          {user?.name || "—"}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <p className="px-3 py-2 border rounded text-sm">
                          {user?.email || "—"}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Account Type</Label>
                        <div className="flex items-center gap-2">
                          <Badge variant={user?.role === "admin" ? "default" : "secondary"}>
                            {user?.role.toLocaleUpperCase() || "—"}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Member Since</Label>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span>{user?.createdAt?.toLocaleDateString() || "—"}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>


              {/* Account Stats */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Orders</span>
                      <span className="font-semibold">{user?.orders?.length || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Spent</span>
                      <span className="font-semibold">
                        ${user?.orders?.reduce((sum, order) => sum + order.totalPrice, 0).toFixed(2) || "0.00"}
                      </span>
                    </div>
                  </CardContent>
                </Card>                
              </div>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>View and track all your orders</CardDescription>
              </CardHeader>
              <CardContent>
                {user?.orders && user?.orders.length > 0 ? (
                  <div className="space-y-4">
                    {user?.orders.map((order) => (
                      <Card key={order.id} className="border-l-4 border-l-green-500">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="space-y-2">
                              <div className="flex items-center gap-4">
                                <h3 className="font-semibold">Order #{order.code}</h3>
                                <Badge variant={getStatusColor(order.status)}>{order.status}</Badge>
                              </div>
                              <div className="text-sm text-gray-600 space-y-1">
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4" />
                                  {order.createdAt?.toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Package className="h-4 w-4" />
                                  {order.items.length} items
                                </div>
                              </div>
                            </div>
                            <div className="text-right space-y-2">
                              <div className="text-2xl font-bold text-green-600">${order.totalPrice}</div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => handleViewOrder(order)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </Button>
                                {order.status === "delivered" && (
                                  <Button variant="outline" size="sm">
                                    <Star className="h-4 w-4 mr-2" />
                                    Review
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-600 mb-4">Start shopping to see your orders here</p>
                    <Button onClick={() => router.push("/")}>Start Shopping</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>         
            
        </Tabs>
      </div>

      {/* Order Details Dialog */}
      <Dialog open={showOrderDetails} onOpenChange={setShowOrderDetails}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Order Details - #{selectedOrder?.code}
            </DialogTitle>
            <DialogDescription>Complete information about your order</DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-gray-600">Order Date</Label>
                      <p className="font-medium">{selectedOrder.createdAt.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Status</Label>
                      <div className="mt-1">
                        <Badge variant={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Total Items</Label>
                      <p className="font-medium">{selectedOrder.items.length}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Total Amount</Label>
                      <p className="font-medium text-green-600">${selectedOrder.totalPrice}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Products */}
              <div>
                <h3 className="font-semibold mb-4">Order Items</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((product, index) => (
                    <Card key={`${product.product.id}-${index}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.product.image || "/placeholder.svg"}
                            alt={product.product.name || "Product Image"}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium">{product.product.name}</h4>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-sm text-gray-600">Qty: {product.quantity}</span>
                              <span className="font-medium">${product.product.price}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${(product.product.price * product.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowOrderDetails(false)}>
                  Close
                </Button>
                <Button>
                  <Truck className="h-4 w-4 mr-2" />
                  Track Order
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <LoadingOverlay isLoading={isLoading} message="Loading profile..." />
    </div>
  )
}
