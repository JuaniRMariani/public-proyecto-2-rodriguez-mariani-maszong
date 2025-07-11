"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { XCircle, RefreshCw, ArrowLeft, HelpCircle, MessageCircle } from "lucide-react"

export default function CheckoutFailurePage() {
  const searchParams = useSearchParams()
  const paymentId = searchParams.get("payment_id")
  const status = searchParams.get("status")

  const getErrorMessage = () => {
    switch (status) {
      case "rejected":
        return "Your payment was rejected. This may be due to insufficient funds or issues with the card."
      case "cancelled":
        return "The payment was cancelled. You can try again anytime."
      default:
        return "There was a problem processing your payment. Please try again."
    }
  }

  const getErrorTitle = () => {
    switch (status) {
      case "rejected":
        return "Payment Rejected"
      case "cancelled":
        return "Payment Cancelled"
      default:
        return "Payment Error"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Error Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="h-12 w-12 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-red-800 mb-2">{getErrorTitle()}</h1>
            <p className="text-lg text-red-700">{getErrorMessage()}</p>
          </div>

          {/* Error Details Card */}
          <Card className="mb-6 border-red-200">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">What can you do?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <RefreshCw className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Try again</p>
                    <p className="text-xs text-muted-foreground">
                      Double-check your card details and try the payment again
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <HelpCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Use another payment method</p>
                    <p className="text-xs text-muted-foreground">
                      Try using another card, cash, or bank transfer
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MessageCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Contact support</p>
                    <p className="text-xs text-muted-foreground">If the issue persists, our team will assist you</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Button className="h-12">
              <Link href="/orders/checkout" className="flex items-center justify-center">
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Link>
            </Button>
            <Button variant="outline" className="h-12">
              <Link href="/" className="flex items-center justify-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Store
              </Link>
            </Button>
          </div>

          {/* Help Section */}
          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <MessageCircle className="h-6 w-6 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-900 mb-2">Need help?</h4>
                  <p className="text-sm text-orange-800 mb-3">
                    Our support team is available to help you with any payment issue.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" className="bg-white">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp: +54 9 11 1234-5678
                    </Button>
                    <Button size="sm" variant="outline" className="bg-white">
                      Email: soporte@climbgear.com
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment ID Info */}
          {paymentId && (
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">Reference ID: {paymentId}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
