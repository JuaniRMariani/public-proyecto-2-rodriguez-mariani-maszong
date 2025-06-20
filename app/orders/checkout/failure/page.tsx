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
        return "Tu pago fue rechazado. Esto puede deberse a fondos insuficientes o problemas con la tarjeta."
      case "cancelled":
        return "El pago fue cancelado. Puedes intentar nuevamente cuando gustes."
      default:
        return "Hubo un problema al procesar tu pago. Por favor, intenta nuevamente."
    }
  }

  const getErrorTitle = () => {
    switch (status) {
      case "rejected":
        return "Pago rechazado"
      case "cancelled":
        return "Pago cancelado"
      default:
        return "Error en el pago"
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
              <h3 className="font-semibold text-lg mb-4">¿Qué puedes hacer?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <RefreshCw className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Intentar nuevamente</p>
                    <p className="text-xs text-muted-foreground">
                      Verifica los datos de tu tarjeta y vuelve a intentar el pago
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <HelpCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Usar otro método de pago</p>
                    <p className="text-xs text-muted-foreground">
                      Prueba con otra tarjeta, efectivo o transferencia bancaria
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MessageCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Contactar soporte</p>
                    <p className="text-xs text-muted-foreground">Si el problema persiste, nuestro equipo te ayudará</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Button asChild className="h-12">
              <Link href="/checkout" className="flex items-center justify-center">
                <RefreshCw className="mr-2 h-4 w-4" />
                Intentar nuevamente
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12">
              <Link href="/" className="flex items-center justify-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la tienda
              </Link>
            </Button>
          </div>

          {/* Help Section */}
          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <MessageCircle className="h-6 w-6 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-900 mb-2">¿Necesitas ayuda?</h4>
                  <p className="text-sm text-orange-800 mb-3">
                    Nuestro equipo de soporte está disponible para ayudarte con cualquier problema de pago.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" className="bg-white">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp: +54 9 11 1234-5678
                    </Button>
                    <Button size="sm" variant="outline" className="bg-white">
                      Email: soporte@nakaoutdoors.com
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment ID Info */}
          {paymentId && (
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">ID de referencia: {paymentId}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
