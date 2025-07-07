"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProductDTO } from "@/features/products/types"
import { useRouter } from "next/navigation"
import { CartItem } from "@/features/orders/types"
import { CartContext } from "@/context/cart-context"
import { useContext } from "react"

interface ProductProps {
  product: ProductDTO
}

export default function ProductCard( { product }: ProductProps ) {
  const { addToCart } = useContext(CartContext)
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/products/${product.id}`);
  };
  
  return (
    <Card onClick={handleCardClick} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-square overflow-hidden rounded-t-lg">
          <img
            src={product.image || "/placeholder.svg?height=300&width=300"}
            alt={product.name || ""}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">      
        <Badge variant="secondary" className="mb-2 hover:scale-105 transition-transform duration-200">
          {product.category}
        </Badge>
        <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        <p className="text-2xl font-bold text-green-600">${product.price}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full group"
          onClick={(e) => {e.stopPropagation(); addToCart({product: product, quantity: 1})}}
          variant="default"
          disabled={product.stock === 0}
        >
          <span className="group-hover:scale-110 transition-transform duration-200">{product.stock === 0 ? "Out of stock" : "Add to Cart"}</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
