"use client"

import { useContext, useEffect, useState, } from 'react'
import { CartContext } from '@/components/context/cart-context'
import PaymentBrick from '@/components/mp-payment-brick'
import { createPreferenceId } from '@/features/checkout/mercadopago'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, CheckCircle, Clock, CreditCard, Shield, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@radix-ui/react-separator'

export default function CheckoutPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const { cartItems, getTotalPrice, getTotalItems } = useContext(CartContext)
  const [preferenceId, setPreferenceId] = useState<string | null>(null)

  const subtotal = getTotalPrice()
  const shipping = subtotal >= 50000 ? 0 : 2500
  const tax = Math.round(subtotal * 0.21) // 21% IVA
  const total = subtotal + shipping + tax

  useEffect(() => {
    const createPreference = async () => {
      if (cartItems.length === 0) {
        setIsLoading(false)
        return
      }
      try {
        const preferenceId = await createPreferenceId(cartItems)
        setPreferenceId(preferenceId)
        
      } catch (err) {
        console.error('Error al crear preferencia:', err)
      } finally {
        setIsLoading(false)
      }
    }

    createPreference()
  }, [cartItems])

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <h2 className="text-2xl font-bold mb-4">Tu carrito está vacío</h2>
          <p className="text-muted-foreground mb-6">Agrega algunos productos para continuar con la compra.</p>
          <Button variant="outline" className="w-full max-w-xs">
            <Link href="/">Continuar comprando</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="ghost">
              <Link href="/" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la tienda
              </Link>
            </Button>
          </div>
          <div className='text-center'>
              <h1 className="text-3xl font-bold">Finalizar compra</h1>
              <p className="text-muted-foreground">Completa tu pedido de forma segura</p>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-green-600" />
            <span className="text-sm text-muted-foreground">Compra 100% segura</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Método de pago
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Selecciona tu método de pago preferido. Todos los pagos están protegidos por Mercado Pago.
                </p>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-muted-foreground">Cargando métodos de pago...</p>
                  </div>
                ) : isRedirecting ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-muted-foreground">Redirigiendo a Mercado Pago...</p>
                  </div>
                ) : preferenceId ? (
                    <div className="border rounded-lg bg-white">
                      <div className="text-center">
                        <PaymentBrick preferenceId={preferenceId} setIsRedirecting={setIsRedirecting}/>
                        <Button>
                          <Link href="/checkout/success?payment_id=123456&status=approved">Simular pago exitoso</Link>
                        </Button>
                      </div>
                    </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <p className="text-red-600 mb-4">Error al cargar los métodos de pago</p>
                    <Button onClick={() => window.location.reload()}>Reintentar</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Security Info */}
            <Card className="mt-6">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center space-y-2">
                    <Shield className="h-8 w-8 text-green-600" />
                    <h3 className="font-medium">Pago seguro</h3>
                    <p className="text-sm text-muted-foreground">Protección SSL y encriptación de datos</p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <CheckCircle className="h-8 w-8 text-blue-600" />
                    <h3 className="font-medium">Protección al comprador</h3>
                    <p className="text-sm text-muted-foreground">Garantía de devolución del dinero</p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <Clock className="h-8 w-8 text-orange-600" />
                    <h3 className="font-medium">Soporte 24/7</h3>
                    <p className="text-sm text-muted-foreground">Ayuda cuando la necesites</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Resumen del pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={`${item.product.id}`} className="flex items-center space-x-3">
                      <div className="relative w-16 h-16 bg-white border rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image || "/placeholder.svg?height=64&width=64"}
                          alt={item.product.name || "Imagen del producto"}
                          className="object-contain p-1"
                          sizes="64px"
                        />
                        {item.quantity > 1 && (
                          <Badge
                            variant="secondary"
                            className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                          >
                            {item.quantity}
                          </Badge>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                        <p className="text-xs text-muted-foreground">{item.product.brand}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-muted-foreground">
                            {item.quantity} × {'$'+item.product.price}
                          </span>
                        </div>
                      </div>
                      <div className="text-sm font-medium">{'$'+item.product.price * item.quantity}</div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal {getTotalItems()} productos</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Truck className="h-4 w-4" />
                      <span>Envío</span>
                    </div>
                    <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                      {shipping === 0 ? "¡Gratis!" : '$'+shipping}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-green-600">🎉 ¡Felicitaciones! Tu compra califica para envío gratuito</p>
                  )}
                  <div className="flex justify-between text-sm">
                    <span>IVA (21%)</span>
                    <span>{'$'+tax}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{'$'+total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Shipping Info */}
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Información de envío</p>
                      <p className="text-muted-foreground text-xs">
                        {shipping === 0 ? "Envío gratuito • 5-7 días hábiles" : "Envío estándar • 5-7 días hábiles"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground pt-2">
                  <Shield className="h-4 w-4" />
                  <span>Protegido por Mercado Pago</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
