"use client"

import { use, useContext, useEffect, useState } from "react"
import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import { CartContext } from "@/context/cart-context"
import { Product } from "@/features/products/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import SearchBar from "@/components/SearchBar"
import { getAllProducts } from "@/features/products/actions"
import { useSearchParams } from "next/navigation"
import LoginDialog from "@/components/login-dialog"
import { set } from "zod"


export default function ClimbingStore() {
  const searchParams = useSearchParams()
  const { addToCart } = useContext(CartContext)
  const [searchTerm, setSearchTerm] = useState('')
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [products, setProducts] = useState<Product[]>([])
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

  const handleDelete = () => {
    // Implement delete functionality here
    if (productToDelete ) 
      console.log(`Deleted product: ${JSON.stringify(productToDelete)}`)
    setProductToDelete(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Dialog open={!!productToDelete} onOpenChange={(open) => !open && setProductToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Estás seguro de eliminar?</DialogTitle>
          </DialogHeader>
          <p>Se eliminará el producto <strong>{productToDelete?.name}</strong> permanentemente.</p>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive" onClick={handleDelete}>
                Confirm
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <HeroSection />
      <SearchBar onSearch={setSearchTerm} />
      {isLoadingProducts && 
      <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Loading products...</span>
      </div>}
      {productError && <p className="text-center text-red-500">{productError}</p>}
      {!isLoadingProducts && !productError && (
        <ProductGrid products={filteredProducts} onAddToCart={addToCart} onDelete={setProductToDelete}/>
      )}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <LoginDialog setIsLoggingIn={setIsLoggingIn} isLoggingIn={isLoggingIn} />
      </Dialog>
    </div>
  )
}
