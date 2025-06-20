"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Mail, Package, ArrowLeft, AlertCircle } from "lucide-react"

export default function CheckoutPendingPage() {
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
            <h1 className="text-3xl font-bold text-yellow-800 mb-2">Pago pendiente</h1>
            <p className="text-lg text-yellow-700">Tu pago está siendo procesado</p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-6 border-yellow-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Detalles del pedido</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Número de pedido:</span>
                      <span className="font-medium">{orderNumber}</span>
                    </div>
                    {paymentId && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ID de pago:</span>
                        <span className="font-medium">{paymentId}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estado:</span>
                      <span className="font-medium text-yellow-600">Pendiente</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span className="font-medium">{new Date().toLocaleDateString("es-AR")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">¿Qué está pasando?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Procesando pago</p>
                        <p className="text-xs text-muted-foreground">Puede tomar hasta 24 horas</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Te notificaremos</p>
                        <p className="text-xs text-muted-foreground">Por email cuando se confirme</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Package className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Reservamos tu pedido</p>
                        <p className="text-xs text-muted-foreground">Los productos están apartados</p>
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
                  <h4 className="font-medium text-yellow-900 mb-2">¿Por qué está pendiente mi pago?</h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>
                      • <strong>Pago en efectivo:</strong> Esperando confirmación del pago
                    </li>
                    <li>
                      • <strong>Transferencia bancaria:</strong> Verificando la transacción
                    </li>
                    <li>
                      • <strong>Tarjeta de crédito:</strong> Validación adicional del banco
                    </li>
                    <li>
                      • <strong>Otros métodos:</strong> Procesamiento automático en curso
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Button asChild className="h-12">
              <Link href="/orders" className="flex items-center justify-center">
                <Package className="mr-2 h-4 w-4" />
                Ver estado del pedido
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12">
              <Link href="/" className="flex items-center justify-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la tienda
              </Link>
            </Button>
          </div>

          {/* Timeline */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">Cronograma estimado</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Pago pendiente</p>
                    <p className="text-sm text-muted-foreground">Ahora - Procesando tu pago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 opacity-50">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <Mail className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Confirmación</p>
                    <p className="text-sm text-muted-foreground">1-24 horas - Te notificaremos por email</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 opacity-50">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <Package className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Preparación y envío</p>
                    <p className="text-sm text-muted-foreground">2-3 días - Preparamos tu pedido</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment ID Info */}
          {paymentId && (
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">Guarda este número de referencia: {paymentId}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
