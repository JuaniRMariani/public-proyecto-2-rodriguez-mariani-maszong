"use client"

import { Search } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
 
export default function SearchBar() {

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    console.log(`Searching... ${term}`);
    
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('search', term);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    replace(`${pathname}?${params.toString()}`);
  }, 500);

  return (
    <section className="bg-gray-50 py-4">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <form className="max-w-2xl mx-auto">
          <div className="relative flex items-center">
            <Input
              type="text"
              name="search"
              placeholder={"Search for climbing equipment..."}
              className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
              onChange={(e) => handleSearch(e.target.value)}
              defaultValue={searchParams.get('search')?.toString()}
            />
            <Search className="absolute left-4 h-5 w-5 text-gray-400" />
          </div>
        </form>
      </div>
    </section>
  )
}