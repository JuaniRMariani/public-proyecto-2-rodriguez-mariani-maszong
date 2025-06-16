"use client"
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Mountain,
  Tent,
  Backpack,
  Shirt,
  HardDriveIcon as Boot,
  Heart,
  Package,
  Settings,
  LogOut,
  MountainSnow,
  Grid,
} from "lucide-react"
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
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import CartSheet from "@/components/cart-sheet"
import LoginDialog from "@/components/login-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"


const categories = [
    {
      title: "Climbing",
      icon: Mountain,
      items: [
        { name: "Ropes", href: "/climbing/ropes" },
        { name: "Quickdraws", href: "/climbing/quickdraws" },
        { name: "Climbing Shoes", href: "/climbing/shoes" },
        { name: "Helmets", href: "/climbing/helmets" },
      ],
    },
    {
      title: "Camping",
      icon: Tent,
      items: [
        { name: "Tents", href: "/camping/tents" },
        { name: "Sleeping bags", href: "/camping/sleeping-bags" },
        { name: "Stoves and fuels", href: "/camping/stoves-and-fuels" },
        { name: "Tools", href: "/camping/tools" },
      ],
    },
    {
      title: "Hiking",
      icon: Backpack,
      items: [
        { name: "Backpakcs", href: "/hiking/backpacks" },
        { name: "Footwear", href: "/hiking/footwear" },
        { name: "Hiking Pole", href: "/hiking/hiking-pole" },
        { name: "Tools", href: "/hiking/tools" },
      ],
    },
    {
      title: "Alpinism",
      icon: MountainSnow,
      items: [
        { name: "Insulated jackets", href: "/alpinism/insulated-jackets" },
        { name: "Ice Axes", href: "/alpinism/ice-axes" },
        { name: "Accesories", href: "/alpinism/accesories" },
        { name: "Tools", href: "/alpinism/tools" },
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
      title: "Other",
      icon: Grid,
      items: [
        { name: "Yoga", href: "/yoga" },
        { name: "Cicling", href: "/cicling" },
        { name: "Water Sports", href: "/water-sports" },
        { name: "Running", href: "/running" },
      ],
    },
  ]
interface HeaderProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  cartItemCount: number
  isLoggedIn: boolean
  username: string
  onLogout: () => void
}



export default function Header({ searchTerm, setSearchTerm, cartItemCount, isLoggedIn, username, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      {/* Top Bar */}
      <div className="border-b bg-muted/50">
        <div className="container flex h-10 items-center justify-between px-4">
          <div className="flex items-center space-x-4 text-sm">
            <span className="hidden sm:block">Envío gratis en compras mayores a $50.000</span>
            <span className="sm:hidden">Envío gratis +$50k</span>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <Link href="/ayuda" className="hover:underline hidden sm:block">
              Ayuda
            </Link>
            <Link href="/contacto" className="hover:underline">
              Contacto
            </Link>
            <Link href="/sucursales" className="hover:underline hidden sm:block">
              Sucursales
            </Link>
          </div>
        </div>
      </div>
      
      {/* Main Header */}
      <div className="container px-4">
        {/* Primera fila: Logo, Búsqueda, Acciones */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
          <Image
            src="/carabiner_icon.svg"
            alt="ClimbGear Logo"
            width={40}
            height={40}
            className="h-8 w-8 sm:h-10 sm:w-10"
          />
            <span className="text-xl font-bold hidden sm:block">ClimbGear</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input  
                  type="search" 
                  placeholder="Search products..." 
                  className="pl-10 pr-4 w-full" 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)}/>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">

            {/* Shopping Cart*/}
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

            {/* User Account */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="relative">
                      <User className="h-5 w-5" />
                      {username}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      <span>Mi Account</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Package className="mr-2 h-4 w-4" />
                      <span>My Purchases</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Heart className="mr-2 h-4 w-4" />
                      <span>My Wishlist</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Configuration</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <LogOut className="mr-2 h-4 w-4" onClick={onLogout}/>
                      <span>Logout</span>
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
                <LoginDialog />
              </Dialog>
            )}

            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Abrir menú</span>
            </Button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
                type="search" 
                placeholder="Search products..." 
                className="pl-10 pr-4" 
                value={searchTerm} 
            />
          </div>
        </div>

        {/* Desktop Navigation - Segunda fila */}
        <div className="hidden md:block border-t">
          <NavigationMenu className="mx-auto">
            <NavigationMenuList className="flex-wrap justify-center">
              {categories.map((category) => (
                <NavigationMenuItem key={category.title}>
                  <NavigationMenuTrigger className="flex items-center space-x-1">
                    <category.icon className="h-4 w-4" />
                    <span>{category.title}</span>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-4 w-max">
                      <div className="grid grid-cols-1">
                        {category.items.map((item) => (
                          <NavigationMenuLink key={item.name} asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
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
                  href="/ofertas"
                  className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700"
                >
                  <span>Ofertas</span>
                  <Badge variant="destructive" className="ml-1 text-xs">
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
        <div className="md:hidden border-t bg-background">
          <div className="container px-4 py-4">
            <div className="grid gap-4">
              {categories.map((category) => (
                <div key={category.title} className="space-y-2">
                  <div className="flex items-center space-x-2 font-medium">
                    <category.icon className="h-4 w-4" />
                    <span>{category.title}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pl-6">
                    {category.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground"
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
                className="flex items-center space-x-2 font-medium text-red-600"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>Ofertas</span>
                <Badge variant="destructive" className="text-xs">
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
