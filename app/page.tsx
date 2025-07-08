import { Suspense } from "react"
import HeroSection from "@/components/hero-section"
import ProductGrid from "@/components/product-grid"
import SearchBar from "@/components/SearchBar"
import { getProductsByPage } from "@/features/products/actions"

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

  const { products, total } = await getProductsByPage(currentPage, PRODUCTS_PER_PAGE, searchTerm)
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE)

  return (
    <Suspense fallback={<div className="p-8 text-center">Trayendo productos recomendados para vos...</div>}>
      <div className="min-h-screen bg-gray-50">
        <HeroSection />
        <SearchBar />
        <ProductGrid products={products} totalPages={totalPages}/>
      </div>
    </Suspense>
  )
}
