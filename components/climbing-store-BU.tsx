"use client"

import { useEffect, useState } from "react"
import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import { ProductDTO } from "@/features/products/types"
import { Dialog } from "@/components/ui/dialog"
import SearchBar from "@/components/SearchBar"
import { getAllProducts } from "@/features/products/actions"
import { useSearchParams } from "next/navigation"
import LoginDialog from "@/components/login-dialog"


export default function ClimbingStore() {
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [products, setProducts] = useState<ProductDTO[]>([])
  const [isLoadingProducts, setIsLoadingProducts] = useState(false)
  const [productError, setProductError] = useState<string | null>(null)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)


  useEffect(() => {
    const loginParam = searchParams.get('login')
    if (loginParam === 'true') {
      setIsLoggingIn(false)
      setShowLoginDialog(true)
      window.history.replaceState({}, '', '/')
    }
  }, [searchParams])


  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setIsLoadingProducts(true)
      setProductError(null)
      const productsData = await getAllProducts()
      setProducts(productsData)
    } catch (error: any) {
      console.error("Error loading products:", error)
      setProductError(error.message || "Failed to load products")
    } finally {
      setIsLoadingProducts(false)
    }
  }


  const filteredProducts = products.filter(product => 
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchTerm.toLowerCase())
  )



  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      <SearchBar />
      {isLoadingProducts && 
      <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Loading products...</span>
      </div>}
      {productError && <p className="text-center text-red-500">{productError}</p>}
      {!isLoadingProducts && !productError && (
        <ProductGrid products={filteredProducts} />
      )}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <LoginDialog setIsLoggingIn={setIsLoggingIn} isLoggingIn={isLoggingIn} />
      </Dialog>
    </div>
  )
}
