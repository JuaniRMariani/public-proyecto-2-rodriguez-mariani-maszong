'use client'

import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useTransition } from 'react'
import LoadingOverlay from './ui/loading-overlay'

interface Props {
  totalPages: number
}

export default function PaginationControls({ totalPages }: Props) {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const currentPage = Number(searchParams.get('page')) || 1
  const searchTerm = searchParams.get('search') || ''
  const [isPending, startTransition ] = useTransition()

  const createPageLink = (page: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', page.toString())
    if (searchTerm) params.set('search', searchTerm)
    return `${pathname}?${params.toString()}`
  }

  const goToPage = (page: number) => {
    startTransition(() => {
      router.push(createPageLink(page))
    })
  }

  return (
    <div className="flex items-center justify-center gap-2 py-6 flex-wrap">
      <Button
        variant="outline"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage <= 1}
      >
        « Prev
      </Button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? 'default' : 'outline'}
          onClick={() => goToPage(page)}
        >
          {page}
        </Button>
      ))}

      <Button
        variant="outline"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next »
      </Button>
      <LoadingOverlay isLoading={isPending} message='Loading products...' />
    </div>
  )
}
