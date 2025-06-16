"use client"

import { Search } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
}

export default function SearchBar({ 
  onSearch = () => {}, 
  placeholder = "Search for climbing gear..." 
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const query = formData.get('search') as string
    onSearch(query)
  }

  return (
    <section className="bg-gray-50 py-4">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="relative flex items-center">
            <Input
              type="text"
              name="search"
              placeholder={placeholder}
              className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
              onChange={(e) => onSearch(e.target.value)}
            />
            <Search className="absolute left-4 h-5 w-5 text-gray-400" />
          </div>
        </form>
      </div>
    </section>
  )
}