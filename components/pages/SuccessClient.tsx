"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Mail, ArrowRight, Download } from "lucide-react"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const [orderDetails, setOrderDetails] = useState({
    paymentId: searchParams.get("payment_id") || "",
    status: searchParams.get("status") || "",
    externalReference: searchParams.get("external_reference") || "",
    merchantOrderId: searchParams.get("merchant_order_id") || "",
  })

  const orderNumber = orderDetails.externalReference || `NK-${Date.now().toString().slice(-6)}`

  useEffect(() => {
    // Here you could fetch additional order details from your API
    // using the payment_id or external_reference
  }, [orderDetails.paymentId])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-green-800 mb-2">¡Pago exitoso!</h1>
            <p className="text-lg text-green-700">Tu pedido ha sido confirmado y procesado</p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-6 border-green-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Detalles del pedido</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Número de pedido:</span>
                      <span className="font-medium">{orderNumber}</span>
                    </div>
                    {orderDetails.paymentId && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ID de pago:</span>
                        <span className="font-medium">{orderDetails.paymentId}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estado:</span>
                      <span className="font-medium text-green-600">Aprobado</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span className="font-medium">{new Date().toLocaleDateString("es-AR")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">¿Qué sigue?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Confirmación por email</p>
                        <p className="text-xs text-muted-foreground">Te enviaremos los detalles a tu correo</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Package className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Preparación del pedido</p>
                        <p className="text-xs text-muted-foreground">1-2 días hábiles</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Truck className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Envío</p>
                        <p className="text-xs text-muted-foreground">5-7 días hábiles</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-6">
            {/* <Button className="h-12">
              <Link href="/orders" className="flex items-center justify-center">
                <Package className="mr-2 h-4 w-4" />
                Ver mis pedidos
              </Link>
            </Button> */}
            {/* <Button variant="outline" className="h-12">
              <Download className="mr-2 h-4 w-4" />
              Descargar factura
            </Button> */}
            <Button variant="outline" className="h-12">
              <Link href="/" className="flex items-center justify-center">
                Seguir comprando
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
                  <h4 className="font-medium text-blue-900 mb-1">Información importante</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Recibirás un email de confirmación en los próximos minutos</li>
                    <li>• Podrás hacer seguimiento de tu pedido desde "Mis pedidos"</li>
                    <li>• Si tienes alguna consulta, contáctanos por WhatsApp</li>
                    <li>• Tu compra está protegida por la Garantía de Mercado Pago</li>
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
