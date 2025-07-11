"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Mail, Package, ArrowLeft, AlertCircle } from "lucide-react"
import { useSession } from "next-auth/react"

export default function CheckoutPendingPage() {
  const { data: session } = useSession()
  const searchParams = useSearchParams()
  const paymentId = searchParams.get("payment_id")
  const externalReference = searchParams.get("external_reference")

  const orderNumber = externalReference || `NK-${Date.now().toString().slice(-6)}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Pending Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-12 w-12 text-yellow-600" />
            </div>
            <h1 className="text-3xl font-bold text-yellow-800 mb-2">Payment Pending</h1>
            <p className="text-lg text-yellow-700">Your payment is being processed</p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-6 border-yellow-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Order Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order Number:</span>
                      <span className="font-medium">{orderNumber}</span>
                    </div>
                    {paymentId && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment ID:</span>
                        <span className="font-medium">{paymentId}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-medium text-yellow-600">Pending</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{new Date().toLocaleDateString("en-US")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">What’s going on?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Processing payment</p>
                        <p className="text-xs text-muted-foreground">It may take up to 24 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">We'll notify you</p>
                        <p className="text-xs text-muted-foreground">Via email once it’s confirmed</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Package className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Your order is reserved</p>
                        <p className="text-xs text-muted-foreground">Products are on hold</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Info */}
          <Card className="mb-6 bg-yellow-50 border-yellow-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-6 w-6 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-yellow-900 mb-2">Why is my payment pending?</h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>
                      • <strong>Cash payment:</strong> Awaiting payment confirmation
                    </li>
                    <li>
                      • <strong>Bank transfer:</strong> Verifying transaction
                    </li>
                    <li>
                      • <strong>Credit card:</strong> Additional bank validation
                    </li>
                    <li>
                      • <strong>Other methods:</strong> Automatic processing in progress
                    </li>
                  </ul>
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
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Store
              </Link>
            </Button>
          </div>

          {/* Timeline */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">Estimated Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Payment Pending</p>
                    <p className="text-sm text-muted-foreground">Now – Your payment is being processed</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 opacity-50">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Confirmation</p>
                    <p className="text-sm text-muted-foreground">1–24 hours – You'll be notified via email</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 opacity-50">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <Package className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Preparation & Shipping</p>
                    <p className="text-sm text-muted-foreground">2–3 days – We'll prepare your order</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment ID Info */}
          {paymentId && (
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">Save this reference number: {paymentId}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
