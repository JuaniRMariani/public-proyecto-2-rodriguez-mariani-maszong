"use client"

import { useParams, useRouter } from "next/navigation"
import { useState, useEffect, useContext } from "react"
import { ArrowLeft, Filter, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import ProductCard from "@/components/product-card"
import { CartContext } from "@/context/cart-context"
import { AuthContext } from "@/context/auth-context"
import { ProductDTO } from "@/features/products/types"
import { Category, CategorySlug } from "@/constants/category"
import { getAllProducts } from "@/features/products/actions"


export default function CategoryPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart, getTotalItems } = useContext(CartContext)

  const category = params.category as string
  const categorySlug = params.slug as string
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filteredProducts, setFilteredProducts] = useState<ProductDTO[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      const allProducts = await getAllProducts()
      const products = allProducts.filter((product) => product.category?.toLowerCase() === categorySlug.toLowerCase())
      setFilteredProducts(products)
    }
    fetchProducts()
  }, [category])

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "name":
        return a.name?.localeCompare(b.name ?? "") || 0
      default:
        return 0
    }
  })

  const categoryExists = Object.values(CategorySlug).includes(categorySlug as CategorySlug) 
  const categoryNames = Category
  const displayName = ((categorySlug.toLowerCase() in categoryNames)
    ? categoryNames[categorySlug.toLowerCase() as keyof typeof categoryNames]
    : categorySlug).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())

  

  if (!categoryExists) {
    return (
      <div className="min-h-screen bg-gray-50">      

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Category Not Found</h1>
            <p className="text-gray-600 mb-8">The category "{categorySlug}" doesn't exist.</p>
            <Button onClick={() => router.push("/")} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </div>

      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => router.push("/")} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>

              <Separator orientation="vertical" className="h-8" />

              <div className="flex items-center gap-3">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{displayName}</h1>
                  <p className="text-gray-600">
                    {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} available
                  </p>
                </div>
              </div>
            </div>

            {/* Filters and Controls */}
        <div className="max-w-7xl mx-auto lg:px-8 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Sort by:</span>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name (A-Z)</SelectItem>
                  <SelectItem value="price-low">Price (Low to High)</SelectItem>
                  <SelectItem value="price-high">Price (High to Low)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 ml-3">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            </div>
          </div>

            <Badge variant="outline" className="text-sm">
              {filteredProducts.length} items
            </Badge>
          </div>
        </div>
        
      </section>      

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
            <p className="text-gray-600 mb-8">We don't have any products in the {displayName} category yet.</p>
            <Button onClick={() => router.push("/")} variant="outline">
              Browse All Products
            </Button>
          </div>
        ) : (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {sortedProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg border p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-6">
                      <img
                        src={product.image || "/placeholder.svg"}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                            <Badge variant="secondary" className="text-xs">
                              {product.category}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600 mb-3">${product.price}</p>
                            <Button onClick={() => addToCart({ product, quantity: 1 })} className="min-w-[120px]">
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>

    </div>
  )
}
