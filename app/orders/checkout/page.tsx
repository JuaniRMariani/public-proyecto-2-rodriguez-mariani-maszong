"use client"

import { useContext, useEffect, useState, } from 'react'
import { CartContext } from '@/components/context/cart-context'
import PaymentBrick from '@/components/mp-payment-brick'
import { createPreferenceId } from '@/features/checkout/mercadopago'

export default function CheckoutPage() {
  const { cartItems } = useContext(CartContext)
  const [preferenceId, setPreferenceId] = useState<string | null>(null)

  useEffect(() => {
    const createPreference = async () => {
      if (cartItems.length === 0) return

      try {
        const preferenceId = await createPreferenceId(cartItems)
        setPreferenceId(preferenceId)
        
      } catch (err) {
        console.error('Error al crear preferencia:', err)
      }
    }

    createPreference()
  }, [cartItems])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Finalizar compra</h1>
      {preferenceId ? (
        <PaymentBrick preferenceId={preferenceId} />
      ) : (
        <p>Cargando pasarela de pago...</p>
      )}
    </div>
  )
}
