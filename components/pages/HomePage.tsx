"use client"

import { useContext, useEffect, useState } from "react"
import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import { ProductDTO } from "@/features/products/types"
import { Dialog } from "@/components/ui/dialog"
import SearchBar from "@/components/SearchBar"
import { useSearchParams } from "next/navigation"
import LoginDialog from "@/components/login-dialog"
import { AuthContext } from "@/context/auth-context"


export default function ClimbingStore({ products, totalPages }: { products: ProductDTO[]; totalPages: number; }) {
  const searchParams = useSearchParams()
  const { login } = useContext(AuthContext)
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

  return (
    <div className="min-h-screen bg-gray-50">      
      <HeroSection />
      <SearchBar />
      <ProductGrid products={products} totalPages={totalPages} />
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <LoginDialog setIsLoggingIn={setIsLoggingIn} isLoggingIn={isLoggingIn} Login={login} setShowLoginDialog={setShowLoginDialog} />
      </Dialog>
    </div>
  )
}
