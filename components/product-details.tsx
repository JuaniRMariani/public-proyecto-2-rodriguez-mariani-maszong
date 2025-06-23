"use client"

import type React from "react"

import { useState, useContext } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ChevronRight, Minus, Plus, ShoppingCart, Truck, ArrowLeft } from "lucide-react"
import { CartContext } from "@/context/cart-context"
import { ProductDTO } from "../features/products/types"

interface ProductDetailsProps {
  product: ProductDTO
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { addToCart } = useContext(CartContext)
  const [loading, setLoading] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const handleQuantityChange = (value: number) => {
    if (value >= 1 && value <= (product?.stock || 10)) {
      setQuantity(value)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-muted-foreground">Loading product information...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <p className="mt-2 text-muted-foreground">The product you're looking for doesn't exist or has been removed.</p>
          <Button asChild className="mt-4">
            <Link href="/">Back to store</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <Link href={`/category/${product.category}`} className="hover:text-foreground">
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <span className="text-foreground font-medium truncate">{product.name}</span>
      </div>

      <Button variant="ghost" className="mb-4">
        <Link href="/" className="flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to store
        </Link>
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border bg-white">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name || ''}
              fill
              className="object-contain p-4"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs font-normal">
                {product.brand}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold mt-2">{product.name}</h1>
            <h3 className="text-xl font-semibold mb-4">{product.category}</h3>
            <div dangerouslySetInnerHTML={{ __html: product.description || '' }} />
          </div>

          <div className="flex items-baseline space-x-3">
            {/* You can include pricing logic here */}
          </div>

          <Separator />

          {/* Stock and Shipping */}
          <div className="space-y-2">
            <div className="flex items-center text-sm">
              <div className={`h-3 w-3 rounded-full mr-2 ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`}></div>
              <span>{product.stock > 0 ? `In stock (${product.stock} available)` : "Out of stock"}</span>
            </div>
            <div className="flex items-center text-sm">
              <Truck className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>Free shipping on orders over $50,000</span>
            </div>
          </div>

          {/* Quantity Selector */}
          <div>
            <h3 className="text-sm font-medium mb-3">Quantity</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => handleQuantityChange(Number.parseInt(e.target.value) || 1)}
                className="w-16 text-center"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button className="flex-1" size="lg" onClick={() => addToCart({ product, quantity })} disabled={product.stock <= 0}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to cart
            </Button>
            <Button variant="secondary" size="lg" className="flex-1">
              Buy now
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <div className="prose max-w-none">
          <h3 className="text-xl font-semibold mb-4">Technical Specifications and Details</h3>
          <table className="w-full border-collapse">
            <tbody>
              {/* Add technical details if needed */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
