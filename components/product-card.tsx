"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Product } from "@/features/products/types"
import { useRouter } from "next/navigation"
import { CartItem } from "@/features/orders/types"

interface ProductProps {
  product: Product
  onAddToCart: (item: CartItem) => void
  onDelete: (product: Product) => void
}

export default function ProductCard( { product, onAddToCart, onDelete }: ProductProps ) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/product/${product.id}`);
  };

  const handleModify = (id: string) => {
    router.push(`/product/${id}/modify`);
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
        <button
          onClick={(e) => {e.stopPropagation(); handleModify(product.id);}}
          className="absolute top-2 right-10 w-6 h-6 flex items-center justify-center bg-green-500 text-white rounded-full hover:bg-green-700 transition duration-200 ease-in-out"
          aria-label="Edit product"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M15.232 1.232a3 3 0 00-4.243 0L1.5 10.5V16h5.5l9.489-9.489a3 3 0 000-4.243zM3.5 14H2v-1.5L11.5 2l1.5 1.5L3.5 14z" />
          </svg>
        </button>
      {onDelete && (
        <button
          onClick={(e) => {e.stopPropagation(); onDelete(product);}}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-700 transition duration-200 ease-in-out"
          aria-label="Delete product"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0H7" />
          </svg>
        </button>
      )}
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
          onClick={(e) => {e.stopPropagation(); onAddToCart({product: product, quantity: 1})}}
          variant="default"
        >
          <span className="group-hover:scale-110 transition-transform duration-200">Add to Cart</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
