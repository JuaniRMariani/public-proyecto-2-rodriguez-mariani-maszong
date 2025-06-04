"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProductProps {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
  onAddToCart: (product: ProductProps) => void
}

export default function ProductCard({ id, name, price, image, category, description, onAddToCart }: ProductProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-square overflow-hidden rounded-t-lg">
          <img
            src={image || "/placeholder.svg?height=300&width=300"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <Badge variant="secondary" className="mb-2 hover:scale-105 transition-transform duration-200">
          {category}
        </Badge>
        <CardTitle className="text-lg mb-2">{name}</CardTitle>
        <p className="text-gray-600 text-sm mb-3">{description}</p>
        <p className="text-2xl font-bold text-green-600">${price}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full group"
          onClick={() => onAddToCart({
            id, name, price, image, category, description,
            onAddToCart: function (product: ProductProps): void {
              throw new Error("Function not implemented.")
            }
          })}
          variant="default"
        >
          <span className="group-hover:scale-110 transition-transform duration-200">Add to Cart</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
