"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Mail, ArrowRight } from "lucide-react"
import { useSession } from "next-auth/react"

export default function CheckoutSuccessPage() {
  const { data: session } = useSession()
  const searchParams = useSearchParams()
  const [orderDetails, setOrderDetails] = useState({
    paymentId: searchParams.get("payment_id") || "",
    status: searchParams.get("status") || "",
    externalReference: searchParams.get("external_reference") || "",
    merchantOrderId: searchParams.get("merchant_order_id") || "",
  })

  const orderNumber = orderDetails.externalReference || `NK-${Date.now().toString().slice(-6)}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-green-800 mb-2">Payment Successful!</h1>
            <p className="text-lg text-green-700">Your order has been confirmed and is being processed</p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-6 border-green-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Order Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order Number:</span>
                      <span className="font-medium">{orderNumber}</span>
                    </div>
                    {orderDetails.paymentId && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment ID:</span>
                        <span className="font-medium">{orderDetails.paymentId}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-medium text-green-600">Approved</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{new Date().toLocaleDateString("en-US")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">What’s next?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Email Confirmation</p>
                        <p className="text-xs text-muted-foreground">We’ll send the details to your email</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Package className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Order Preparation</p>
                        <p className="text-xs text-muted-foreground">1–2 business days</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Truck className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Shipping</p>
                        <p className="text-xs text-muted-foreground">5–7 business days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {session?.user &&
              <Button className="h-12">
                <Link href="/profile" className="flex items-center justify-center">
                  <Package className="mr-2 h-4 w-4" />
                  Go to Profile
                </Link>
              </Button>
            }
            <Button variant="outline" className="h-12">
              <Link href="/" className="flex items-center justify-center">
                Continue Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Additional Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">i</span>
                </div>
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">Important Information</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• You’ll receive a confirmation email in a few minutes</li>
                    <li>• You can track your order from "My Orders"</li>
                    <li>• If you have any questions, contact us via WhatsApp</li>
                    <li>• Your purchase is protected by Mercado Pago Guarantee</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
