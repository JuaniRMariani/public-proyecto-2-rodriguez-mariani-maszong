"use client"

import { useContext, useEffect, useState, } from 'react'
import { CartContext } from '@/components/context/cart-context'
import PaymentBrick from '@/components/mp-payment-brick'
import { createPreferenceId } from '@/lib/mercadopago/preferenceId'

export default function CheckoutPage() {
  const { cartItems } = useContext(CartContext)
//   const { user } = useContext(UserContext)
  const [preferenceId, setPreferenceId] = useState<string | null>(null)

  useEffect(() => {
    const createPreference = async () => {
      if (cartItems.length === 0) return

      try {
        // const res = await fetch('/api/create_preference', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({
        //     items: cartItems.map(item => ({
        //       id: item.product.id,
        //       title: item.product.name,
        //       description: item.product.description,
        //       picture_url: item.product.image, 
        //       category_id: item.product.category,
        //       quantity: item.quantity,
        //       unit_price: item.product.price,
        //       currency_id: 'ARS',
        //     })),
        //     payer: {
        //       name: 'Test User',
        //       email: 'test0@gmail.com',
        //     },
        //   }),
        // })

        // if (!res.ok) throw new Error('Error al crear preferencia')

        // const data = await res.json()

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
