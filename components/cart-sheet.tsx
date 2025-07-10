"use client"

import { useContext, useState } from "react"
import { Plus, Minus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { useRouter } from "next/navigation"
import { CartContext } from "@/context/cart-context"
import { set } from "zod"

interface CartSheetProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  setConfirmClearCart: (value: boolean) => void
}

export default function CartSheet( {isOpen, onOpenChange, setConfirmClearCart}: CartSheetProps) {
  const { cartItems, updateQuantity, getTotalPrice } = useContext(CartContext)
  const router = useRouter()

  const handleCheckout = () => {
    if (isOpen)
      onOpenChange(false)
    router.push("/orders/checkout")
  }

  return (
    <SheetContent className="bg-white max-w-5/6 w-full">
      <SheetHeader>
        <SheetTitle>Shopping Cart</SheetTitle>
      </SheetHeader>
      <div className="mt-6 space-y-4">
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Your cart is empty</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex items-center space-x-4 py-4 border-b">
                <img
                  src={item.product.image || "/placeholder.svg"}
                  alt={item.product.name ?? undefined}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.product.name}</h4>
                  <p className="text-green-600 font-semibold">${item.product.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="h-8 w-8"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="h-8 w-8"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon-sm"
                    onClick={() => updateQuantity(item.product.id, 0)}
                    className="h-8 w-8"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
            <Separator/>
            <div className="space-y-4">
              <div className="flex justify-between items-center font-semibold text-lg">
                <span>Total: ${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex space-y-2">
                <Button className="w-full" size="lg" variant="default" onClick={handleCheckout}>
                  Checkout
                </Button>
                <Button className="sm" size="lg" variant="outline" onClick={() => setConfirmClearCart(true)}>
                  Clear Cart
                </Button>
              </div>
            </div>
          </>
        )}       
      </div>      
    </SheetContent>
  )
}
