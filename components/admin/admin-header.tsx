"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Package, ShoppingCart, TrendingUp, Users } from "lucide-react"
import { useContext } from "react"
import { WebPushContext } from "@/context/web-push-context"

export default function AdminHeader() {
  const { register, unregister, subscription, unsupported } = useContext(WebPushContext)

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Store
              </Button>
            </Link>
            <div className="h-6 w-px bg-gray-300" />
            <h1 className="text-xl font-semibold text-gray-900">ClimbGear Admin</h1>
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/admin/products">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Products
              </Button>
            </Link>
            <Link href="/admin/users">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Users
              </Button>
            </Link>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                Orders
              </Button>
            </Link>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button
              disabled={unsupported}
              variant={
                unsupported
                ? 'default'
                : subscription
                  ? 'destructive'
                  : 'default'
              }
              onClick={
                subscription 
                  ? () => unregister() 
                  : () => register()
              }>
              {unsupported
                ? 'Notifications Unsupported'
                : subscription
                  ? 'Disable Notifications'
                  : 'Allow Notifications'
              }
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
