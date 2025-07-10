import CategoryPageContent from "@/components/pages/CategoryPage";
import { getProductsByCategoryByPage } from "@/features/products/actions"

type Params = Promise<{ slug: string; page?: string }>;

export default async function CategoryPage({ params }: { params: Params} ) {

  const { slug, page } = await params;

  const PRODUCTS_PER_PAGE = 4
  const category = slug || '';
  const currentPage = Number(page) || 1;

  const { products, total } = await getProductsByCategoryByPage(currentPage, PRODUCTS_PER_PAGE, category)
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE)

  return (
    <CategoryPageContent products={products} totalPages={totalPages}/>
  )   
  
}
