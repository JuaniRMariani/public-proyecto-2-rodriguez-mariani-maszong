"use client"
import { Mountain, ShoppingCart, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetTrigger } from "@/components/ui/sheet"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import CartSheet from "@/components/cart-sheet"
import LoginDialog from "@/components/login-dialog"

interface HeaderProps {
  cartItemCount: number
  isLoggedIn: boolean
  username: string
  onLogout: () => void
}

export default function Header({ cartItemCount, isLoggedIn, username, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Mountain className="h-8 w-8 text-green-600" />
            <h1 className="text-2xl font-bold text-gray-900">ClimbGear</h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors duration-200 hover:scale-105">
              Products
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors duration-200 hover:scale-105">
              Categories
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors duration-200 hover:scale-105">
              About
            </a>
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors duration-200 hover:scale-105">
              Contact
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            {/* Enhanced Cart Button with special cart variant */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant={"cart"} size="icon" className="relative group overflow-visible">
                  <ShoppingCart className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs animate-pulse hover:animate-none z-50">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <CartSheet />
            </Sheet>

            {/* Enhanced Login/User Section */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700 hidden sm:block">Welcome, {username}</span>
                <Button variant="profile" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="profile" size="sm" className="group">
                    <User className="h-4 w-4 mr-2 transition-transform duration-200 group-hover:scale-110" />
                    Login
                  </Button>
                </DialogTrigger>
                <LoginDialog />
              </Dialog>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
