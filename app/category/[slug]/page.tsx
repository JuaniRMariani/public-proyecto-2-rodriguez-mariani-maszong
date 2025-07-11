import CategoryPageContent from "@/components/pages/CategoryPage";
import { getProductsByCategoryByPage } from "@/features/products/actions"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
  searchParams?: Promise<{ page?: string }>
}

export default async function CategoryPage({params, searchParams}: CategoryPageProps) {
  const { slug } = await params;
  const searchParamsObj = searchParams ? await searchParams : {};

  const PRODUCTS_PER_PAGE = 8
  const category = slug || '';
  const currentPage = Number(searchParamsObj.page) || 1;

  const { products, total } = await getProductsByCategoryByPage(currentPage, PRODUCTS_PER_PAGE, category)
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE)

  return (
    <CategoryPageContent products={products} totalPages={totalPages}/>
  )   
  
}
