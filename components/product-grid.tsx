import ProductCard from "@/components/product-card"
import { ProductDTO } from "@/features/products/types"
import PaginationControls from "./pagination-controls"
import LoadingOverlay from "./ui/loading-overlay"

interface ProductGridProps {
  products: ProductDTO[],
  totalPages: number
}

export default function ProductGrid({ products, totalPages }: ProductGridProps ) {

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h3 className="text-2xl font-bold text-gray-900 mb-8">Featured Products</h3>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 cursor-pointer">
        {products.map((product) => (
          <ProductCard
            product={product}
            key={product.id}
          />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 py-6">
          <PaginationControls totalPages={totalPages}/>
        </div>
      )}
    </section>
  )
}
