"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowLeft, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ProductDTO } from "@/features/products/types"
import { categoryMapBySlug } from "@/constants/categories"
import ProductGrid from "@/components/product-grid"
import LoadingOverlay from "../ui/loading-overlay"
import { useLoading } from "@/hooks/use-loading"

interface CategoryPageProps {
  products: ProductDTO[]
  totalPages: number
}

export default function CategoryPageContent( {products, totalPages }: CategoryPageProps ) {
  const params = useParams()
  const router = useRouter()

  const categorySlug = params.slug as string
  const [sortBy, setSortBy] = useState("name")
  const { isLoading } = useLoading()
  
  const sortedProducts = [...products].sort((a, b) => {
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

  const matchedCategory = categoryMapBySlug[categorySlug]
  const displayName = matchedCategory?.name ?? categorySlug


  if(!matchedCategory) {
    return (
      <div className="min-h-screen bg-gray-50">      
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Category Not Found</h1>
              <p className="text-gray-600 mb-8">The category "{displayName}" doesn't exist.</p>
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full mx-auto py-8 gap-4">
          <div className="flex items-center gap-4 ">  

            <Button variant="ghost" onClick={() => router.push("/")} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            <Separator orientation="vertical" className="h-8" />

            <div className="flex items-center gap-3">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{displayName}</h1>
                <p className="text-gray-600">
                  {products.length} {products.length === 1 ? "product" : "products"} available
                </p>
              </div>
            </div>
          </div>
          
          {/* Filters and Controls */}
          <div className="flex items-center gap-4">  
            <div className="max-w-7xl mx-auto lg:px-8 py-2 flex items-center justify-between">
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
            </div>
          </div>

          <Badge variant="outline" className="text-sm w-fit px-2 py-1 whitespace-nowrap ml-4 mr-4">
            {products.length} {products.length === 1 ? "item" : "items"}
          </Badge>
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
          <ProductGrid products={sortedProducts} totalPages={totalPages}/>
        )}
      </section>
      {isLoading && (
        <LoadingOverlay
          isLoading={isLoading}
          message="Loading categories..."
        />
      )}
    </div>
  )
}