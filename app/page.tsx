import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import SearchBar from "@/components/SearchBar"
import { getProductsByPage } from "@/features/products/actions"
import PaginationControls from "@/components/pagination-controls"

export default async function ClimbingStorePage(props: {
  searchParams?: Promise<{
    search?: string;
    page?: string;
  }>;
}) {

  const PRODUCTS_PER_PAGE = 8
  const searchParams = await props.searchParams;
  const searchTerm = searchParams?.search || '';
  const currentPage = Number(searchParams?.page) || 1;
  console.log("searchTerm:", searchTerm)

  const { products, total } = await getProductsByPage(currentPage, PRODUCTS_PER_PAGE, searchTerm)
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE)

  console.log("Products on page:", products)
  console.log("Pages:", totalPages)


  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      <SearchBar />
      <ProductGrid products={products}/>
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 py-6">
          <PaginationControls totalPages={totalPages}/>
        </div>
      )}
    </div>
  )
}
