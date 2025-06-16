import ProductCard from "@/components/product-card"
import { Product } from "@/features/products/types"

interface ProductGridProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  onModify: (id: string) => void
  onDelete: (product: Product) => void
}

export default function ProductGrid({ products, onAddToCart, onModify, onDelete }: ProductGridProps ) {

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h3 className="text-2xl font-bold text-gray-900 mb-8">Featured Products</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            onModify={onModify}
            onDelete={onDelete}
            key={product.id}
          />
        ))}
      </div>
    </section>
  )
}
