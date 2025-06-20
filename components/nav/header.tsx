"use client"
import {
  ShoppingCart,
  User,
  Menu,
  X,
  Shirt,
  Heart,
  Package,
  Settings,
  LogOut,
  LinkIcon,
  Tag,
} from "lucide-react"
import { PuzzlePieceIcon, CogIcon, LockClosedIcon } from "@heroicons/react/24/outline"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetTrigger } from "@/components/ui/sheet"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import CartSheet from "@/components/cart-sheet"
import LoginDialog from "@/components/login-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { use, useContext, useEffect, useState } from "react"
import { AuthContext } from "../../context/auth-context"
import { CartContext } from "../../context/cart-context"

const categories = [
  {
    title: "Gear",
    icon: CogIcon,
    items: [
      { name: "Harnesses", href: "/products/harnesses" },
      { name: "Helmets", href: "/products/helmets" },
      { name: "Climbing Shoes", href: "/products/climbing-shoes" },
    ],
  },
  {
    title: "Ropes, Slings & Cords",
    icon: LinkIcon,
    items: [
      { name: "Ropes", href: "/products/ropes" },
      { name: "Slings", href: "/products/slings" },
      { name: "Cords", href: "/products/cords" },
      { name: "Anchor Systems", href: "/products/anchor-systems" },
    ],
  },
  {
    title: "Hardware",
    icon: LockClosedIcon,
    items: [
      { name: "Carabiners - Quickdraws", href: "/hardware/carabiners-quickdraws" },
      { name: "Belay & Rapel Devices", href: "/hardware/safety-devices" },
      { name: "Ascenders - Poleys", href: "/hardware/ascenders-poleys" },
      { name: "Protection", href: "/hardware/protection" },
    ],
  },
  {
    title: "Clothing",
    icon: Shirt,
    items: [
      { name: "Jackets", href: "/clothing/jackets" },
      { name: "Pants", href: "/clothing/pants" },
      { name: "Footwear", href: "/clothing/footwear" },
      { name: "Accesories", href: "/clothing/accesories" },
    ],
  },
    {
    title: "Accesories",
    icon: PuzzlePieceIcon,
    items: [
      { name: "Climbing Holds", href: "/accesories/climbing-holds" },
      { name: "Chalk", href: "/accesories/chalk" },
      { name: "Chalk Bags", href: "/accesories/chalk-bags" },
      { name: "Route Equipment", href: "/accesories/route-equipment" },
      { name: "Bouldering Pads", href: "/accesories/bouldering-pads" },
      { name: "Personal Care", href: "/accesories/personal-care" },
      { name: "Others", href: "/accesories/others" },
    ],
  },
]



export default function Header() {
  const { getTotalItems } = useContext(CartContext);
  const { isLoggedIn, username, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)


  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center space-x-2 flex-shrink-0 transition-all duration-200 hover:scale-105"
          >
            <Image
              src="/carabiner_icon.svg"
              alt="ClimbGear Logo"
              width={40}
              height={40}
              className="h-8 w-8 sm:h-12 sm:w-12 transition-transform duration-200 group-hover:rotate-12"
            />
            <span className="text-2xl font-bold hidden sm:block text-gray-900 hover:text-green-600 transition-colors duration-200">
              ClimbGear
            </span>
          </Link>

          <div className="flex items-center space-x-4 text-sm">
            <Link
              href="/ayuda"
              className="hover:underline hidden sm:block text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105"
            >
              Help
            </Link>
            <Link
              href="/contacto"
              className="hover:underline text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105"
            >
              Contact
            </Link>
            <Link
              href="/sucursales"
              className="hover:underline hidden sm:block text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105"
            >
              Stores 
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Shopping Cart*/}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="cart" size="icon" className="relative group overflow-visible">
                  <ShoppingCart className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs animate-pulse hover:animate-none z-[9999] pointer-events-none">
                      {getTotalItems()}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <CartSheet isOpen={isOpen} onOpenChange={setIsOpen}/>
            </Sheet>

            {/* User Account */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="profile"
                      size="sm"
                      className="relative group transition-all duration-200 hover:scale-105"
                    >
                      <User className="h-5 w-5 mr-2 transition-transform duration-200 group-hover:scale-110" />
                      {username}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem className="transition-colors duration-200 hover:bg-accent cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Mi Account</span>
                    </DropdownMenuItem>

                    {username === "Admin User" ? (               
                      <DropdownMenuItem className="transition-colors duration-200 hover:bg-accent cursor-pointer">
                        <Link href="/admin" className="flex items-center space-x-2">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Admin Section</span>
                        </Link>
                      </DropdownMenuItem>
                    ) : (
                      <>
                        <DropdownMenuItem className="transition-colors duration-200 hover:bg-accent cursor-pointer">
                          <Package className="mr-2 h-4 w-4" />
                          <span>My Purchases</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="transition-colors duration-200 hover:bg-accent cursor-pointer">
                          <Heart className="mr-2 h-4 w-4" />
                          <span>My Wishlist</span>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => {
                        setIsLoggingOut(true);
                        logout();
                        setIsLoggingOut(false);
                      }}
                      className="transition-colors duration-200 hover:bg-destructive hover:text-destructive-foreground cursor-pointer"
                    >
                      <LogOut className="mr-2 h-4 w-4" />                
                      <span className="transition-all duration-200">Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="profile" size="sm" className="group">
                    <User className="h-4 w-4 mr-2 transition-transform duration-200 group-hover:scale-110" />
                    Login
                  </Button>
                </DialogTrigger>        
                <LoginDialog setIsLoggingIn={setIsLoggingIn} isLoggingIn={isLoggingIn} />
              </Dialog>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden transition-all duration-200 hover:scale-110 hover:bg-accent"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 transition-transform duration-200" />
              ) : (
                <Menu className="h-5 w-5 transition-transform duration-200" />
              )}
              <span className="sr-only">Abrir menú</span>
            </Button>
          </div>
        </div>

        {/* Desktop Navigation - Segunda fila */}
        <div className="hidden md:block border-t">
          <NavigationMenu className="mx-auto">
            <NavigationMenuList className="flex-wrap justify-center">
              {categories.map((category) => (
                <NavigationMenuItem key={category.title} className="relative">
                  <NavigationMenuTrigger className="flex items-center space-x-1 transition-all duration-200 hover:scale-105 hover:text-green-600">
                    <category.icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                    <span>{category.title}</span>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-4 w-max">
                      <div className="grid grid-cols-1">
                        {category.items.map((item) => (
                          <NavigationMenuLink key={item.name} asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-200 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground hover:scale-105 hover:shadow-sm"
                            >
                              <div className="text-sm font-medium leading-none">{item.name}</div>
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <Link
                  href="/products/on-sale"
                  className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 transition-all duration-200 hover:scale-105 hover:shadow-sm rounded-md"
                >
                  <Tag className="h-4 w-4" />
                  <span>On Sale!</span>
                  <Badge
                    variant="destructive"
                    className="ml-1 text-xs transition-all duration-200 hover:scale-110 animate-pulse hover:animate-none"
                  >
                    50% OFF
                  </Badge>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid gap-4">
              {categories.map((category) => (
                <div key={category.title} className="space-y-2">
                  <div className="flex items-center space-x-2 font-medium transition-colors duration-200 hover:text-green-600">
                    <category.icon className="h-4 w-4" />
                    <span>{category.title}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pl-6">
                    {category.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 p-1 rounded"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link
                href="/ofertas"
                className="flex items-center space-x-2 font-medium text-red-600 transition-all duration-200 hover:scale-105 hover:text-red-700 p-2 rounded-md hover:bg-red-50"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>Ofertas</span>
                <Badge
                  variant="destructive"
                  className="text-xs transition-all duration-200 hover:scale-110 animate-pulse hover:animate-none"
                >
                  50% OFF
                </Badge>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
