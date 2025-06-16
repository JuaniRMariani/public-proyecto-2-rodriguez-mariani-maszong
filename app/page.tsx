"use client"

import { useContext, useState } from "react"
import Header from "@/components/nav/header"
import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import Footer from "@/components/nav/footer"
import { CartProvider, CartContext } from "@/components/context/cart-context"
import { AuthProvider, AuthContext } from "@/components/context/auth-context"
import { Product } from "@/features/products/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import SearchBar from "@/components/SearchBar"

interface CartItem{
  product: Product
  quantity: number
}

// Sample product data
const products: Product[] = [
  {
    id: '1',
    name: "Dynamic Climbing Rope 60m",
    brand: "ClimbTech",
    price: 189.99,
    stock: 50,
    image: "https://images.unsplash.com/photo-1647897249565-bd723baf36cd?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Ropes",
    description: "High-quality dynamic rope for sport and trad climbing",
    details: "This 60m dynamic climbing rope is designed for both sport and trad climbing, offering excellent durability and performance. It features a dry treatment for enhanced water resistance and a low impact force for added safety.",
  },
  {
    id: '2',
    name: "Climbing Harness Pro",
    brand: "GearUp",
    price: 79.99,
    stock: 30,
    image: "https://plus.unsplash.com/premium_photo-1683380297269-43aa239caaed?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Harnesses",
    description: "Comfortable and durable climbing harness",
    details: "The Climbing Harness Pro is designed for maximum comfort and safety. It features adjustable leg loops, multiple gear loops, and a padded waist belt for long climbs. Suitable for both beginners and experienced climbers.",
  },
  {
    id: '3',
    name: "Quickdraw Set (6 pack)",
    brand: "ClimbSafe",
    price: 119.99,
    stock: 20,
    image: "https://http2.mlstatic.com/D_NQ_NP_826571-MLA84207789715_042025-O.webp",
    category: "Hardware",
    description: "Professional quickdraw set for sport climbing",
    details: "This Quickdraw Set includes 6 high-quality quickdraws with durable carabiners and strong nylon slings. Perfect for sport climbing, these quickdraws provide reliability and ease of use on the rock.",
  },
  {
    id: '4',
    name: "Climbing Helmet",
    brand: "PeakSafety",
    price: 89.99,
    stock: 15,
    image: "https://images.unsplash.com/photo-1606231699039-3f4211407475?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Safety",
    description: "Lightweight and ventilated climbing helmet",
    details: "The Climbing Helmet is designed for maximum protection without compromising comfort. It features a lightweight construction, excellent ventilation, and an adjustable fit system. Ideal for both indoor and outdoor climbing.",
  },
  {
    id: '5',
    name: "Chalk Bag & Belt",
    brand: "ChalkMaster",
    price: 24.99,
    stock: 100,
    image: "https://www.bfgcdn.com/1500_1500_90/335-0591-1211/ocun-lucky-belt-chalk-bag-bf.jpg",
    category: "Accessories",
    description: "Premium chalk bag with adjustable belt",
    details: "This Chalk Bag & Belt combo is perfect for keeping your hands dry while climbing. The bag features a wide opening for easy access, a secure closure, and an adjustable belt for a comfortable fit. Available in various colors.",
  },
  {
    id: '6',
    name: "Climbing Shoes",
    brand: "RockGrip",
    price: 149.99,
    stock: 25,
    image: "https://images.unsplash.com/photo-1691616791156-5f0bf26cd35c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Footwear",
    description: "High-performance climbing shoes for all terrains",
    details: "The RockGrip Climbing Shoes are designed for optimal performance on all types of terrain. They feature a snug fit, sticky rubber soles for excellent grip, and a breathable upper material. Available in various sizes.",
  },
  {
    id: '7',
    name: "Belay Device",
    brand: "ClimbSafe",
    price: 34.99,
    stock: 40,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_xexb5DGBFSywO2YvXQZuySTPKmafhpSERw&s",
    category: "Hardware",
    description: "Reliable belay device for safe climbing",
    details: "The ClimbSafe Belay Device is a must-have for any climber. It provides smooth rope handling and is compatible with various rope diameters. Its lightweight design and durable construction make it ideal for both sport and trad climbing.",
  },
  {
    id: '8',
    name: "Carabiner Set (12 pack)",
    brand: "ClimbTech",
    price: 89.99,
    stock: 60,
    image: "https://media.takealot.com/covers_images/8d490e48b15e48b0a4e9f9a99c2910a8/s-pdpxl.file",
    category: "Hardware",
    description: "Assorted carabiner set for various climbing needs",
    details: "This Carabiner Set includes 12 assorted carabiners in various colors and sizes. Made from high-strength aluminum, these carabiners are perfect for quickdraws, anchors, and other climbing applications. Lightweight and durable.",
  },
]

function ClimbingStore() {
  const { addToCart, getTotalItems } = useContext(CartContext)
  const { isLoggedIn, username, logout } = useContext(AuthContext)
  const [searchTerm, setSearchTerm] = useState('')
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)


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

  const handleModify = (id: string) => {
    // Implement modify functionality here
    console.log(`Modify product with id: ${id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} cartItemCount={getTotalItems()} isLoggedIn={isLoggedIn} username={username} onLogout={logout} />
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
      <SearchBar onSearch={setSearchTerm} placeholder="Search for climb gear..." />
      <ProductGrid products={filteredProducts} onAddToCart={addToCart} onModify={handleModify} onDelete={setProductToDelete}/>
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
