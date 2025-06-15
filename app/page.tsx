"use client"

import { useContext, useState } from "react"
import Header from "@/components/nav/header"
import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import Footer from "@/components/nav/footer"
import { CartProvider, CartContext } from "@/components/context/cart-context"
import { AuthProvider, AuthContext } from "@/components/context/auth-context"

interface Product {
  id: number
  name: string
  brand: string
  price: number
  image: string
  category: string
  description: string
}

interface CartItem{
  product: Product
  quantity: number
}

// Sample product data
const products = [
  {
    id: 1,
    name: "Dynamic Climbing Rope 60m",
    brand: "ClimbTech",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1647897249565-bd723baf36cd?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Ropes",
    description: "High-quality dynamic rope for sport and trad climbing",
  },
  {
    id: 2,
    name: "Climbing Harness Pro",
    brand: "GearUp",
    price: 79.99,
    image: "https://plus.unsplash.com/premium_photo-1683380297269-43aa239caaed?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Harnesses",
    description: "Comfortable and durable climbing harness",
  },
  {
    id: 3,
    name: "Quickdraw Set (6 pack)",
    brand: "ClimbSafe",
    price: 119.99,
    image: "https://http2.mlstatic.com/D_NQ_NP_826571-MLA84207789715_042025-O.webp",
    category: "Hardware",
    description: "Professional quickdraw set for sport climbing",
  },
  {
    id: 4,
    name: "Climbing Helmet",
    brand: "PeakSafety",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1606231699039-3f4211407475?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Safety",
    description: "Lightweight and ventilated climbing helmet",
  },
  {
    id: 5,
    name: "Chalk Bag & Belt",
    brand: "ChalkMaster",
    price: 24.99,
    image: "https://www.bfgcdn.com/1500_1500_90/335-0591-1211/ocun-lucky-belt-chalk-bag-bf.jpg",
    category: "Accessories",
    description: "Premium chalk bag with adjustable belt",
  },
  {
    id: 6,
    name: "Climbing Shoes",
    brand: "RockGrip",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1691616791156-5f0bf26cd35c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Footwear",
    description: "High-performance climbing shoes for all terrains",
  },
  {
    id: 7,
    name: "Belay Device",
    brand: "ClimbSafe",
    price: 34.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_xexb5DGBFSywO2YvXQZuySTPKmafhpSERw&s",
    category: "Hardware",
    description: "Reliable belay device for safe climbing",
  },
  {
    id: 8,
    name: "Carabiner Set (12 pack)",
    brand: "ClimbTech",
    price: 89.99,
    image: "https://media.takealot.com/covers_images/8d490e48b15e48b0a4e9f9a99c2910a8/s-pdpxl.file",
    category: "Hardware",
    description: "Assorted carabiner set for various climbing needs",
  },
]

function ClimbingStore() {
  const { addToCart, getTotalItems } = useContext(CartContext)
  const { isLoggedIn, username, logout } = useContext(AuthContext)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} cartItemCount={getTotalItems()} isLoggedIn={isLoggedIn} username={username} onLogout={logout} />
      <HeroSection />
      <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
      <Footer />
    </div>
  )
}

export default function ClimbingStorePage() {
  return (
    <AuthProvider>
      <CartProvider>
        <ClimbingStore />
      </CartProvider>
    </AuthProvider>
  )
}
