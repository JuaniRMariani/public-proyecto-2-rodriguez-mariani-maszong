import ProductCard from "@/components/product-card"
import { CartItem } from "@/features/orders/types"
import { Product } from "@/features/products/types"
import { Link } from "lucide-react"

interface ProductGridProps {
  products: Product[]
  onAddToCart: (item: CartItem) => void
  onDelete: (product: Product) => void
}

export default function ProductGrid({ products, onAddToCart, onDelete }: ProductGridProps ) {

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h3 className="text-2xl font-bold text-gray-900 mb-8">Featured Products</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            onDelete={onDelete}
            key={product.id}
          />
        ))}
      </div>
    </section>
  )
}
