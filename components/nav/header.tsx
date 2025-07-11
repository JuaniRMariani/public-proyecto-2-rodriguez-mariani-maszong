"use client"
import {
  ShoppingCart,
  User,
  Menu,
  X,
  Settings,
  LogOut,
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
import CartSheet from "@/components/cart-sheet"
import LoginDialog from "@/components/login-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useContext, useEffect, useState, useTransition } from "react"
import { AuthContext } from "../../context/auth-context"
import { CartContext } from "../../context/cart-context"
import { categories } from "../../constants/categories"
import { useSession } from "next-auth/react"
import { UserDTO } from "@/features/users/types"
import { getUser } from "@/features/users/actions"
import { useRouter } from "next/navigation"
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"
import { AlertDialogHeader, AlertDialogFooter } from "../ui/alert-dialog"
import LoadingOverlay from "../ui/loading-overlay"

export default function Header() {
  const router = useRouter();
  const { data: session } = useSession()
  const { getTotalItems } = useContext(CartContext);
  const { isLoggedIn, username, logout, login } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [user, setUser] = useState<UserDTO | null>(null);
  const [confirmClearCart, setConfirmClearCart] = useState(false);
  const { clearCart } = useContext(CartContext)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    const fetchUser = async () => {
      if (session?.user) {
        const dataUser = await getUser(session.user.id)
        setUser(dataUser);
      }
    };
    fetchUser();
  }, [session?.user])

  const handleRoutePush = (url: string) => {
    startTransition(() => {
      router.push(url)
      setIsMenuOpen(false); // Close mobile menu after navigation
    })
  }

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      setLogoutDialogOpen(false);
      handleRoutePush("/");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            className="cursor-pointer group flex items-center space-x-2 flex-shrink-0 transition-all duration-200 hover:scale-105"
            onClick={() => handleRoutePush("/")}
          >
            <Image
              src="/carabiner_icon.svg"
              alt="ClimbGear Logo"
              width={40}
              height={40}
              className="h-8 w-8 sm:h-12 sm:w-12 transition-transform duration-200 group-hover:rotate-12"
            />
            <span className="text-2xl font-bold text-gray-900 hover:text-green-600 transition-colors duration-200">
              ClimbGear
            </span>
          </button>

          <div className="hidden md:flex items-center space-x-4 text-sm">
            <button
              className="cursor-pointer hover:underline hidden sm:block text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105"
              onClick={() => handleRoutePush("/help")}
            >
              Help
            </button>
            <button
              className="cursor-pointer hover:underline text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105"
              onClick={() => handleRoutePush("/contact")}
            >
              Contact
            </button>
            <button
              className="cursor-pointer hover:underline hidden sm:block text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105"
              onClick={() => handleRoutePush("/stores")}
            >
              Stores 
            </button>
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
              <CartSheet isOpen={isOpen} onOpenChange={setIsOpen} setConfirmClearCart={setConfirmClearCart} />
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
                      <User className="h-4 w-4  transition-transform duration-200 group-hover:scale-110 md:mr-2" />
                      <div className="hidden md:block">{username}</div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <h4 className="ml-2 mb-2 text-l font-semibold">{username}</h4>
                    <DropdownMenuSeparator />

                    <DropdownMenuItem onClick={() => { router.push("/profile") }} className="transition-colors duration-200 hover:bg-accent cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          <span>My Account</span>
                    </DropdownMenuItem>

                    {user?.role === "admin" ? (               
                      <DropdownMenuItem onClick={() => { router.push("/admin") }} className="transition-colors duration-200 hover:bg-accent cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Admin Section</span>
                      </DropdownMenuItem>
                    ) : null}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => setLogoutDialogOpen(true)}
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
                <LoginDialog setIsLoggingIn={setIsLoggingIn} isLoggingIn={isLoggingIn} Login={login}/>
              </Dialog>
            )}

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
                            <button
                              onClick={() => handleRoutePush(`/category/${item.slug}`)}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-200 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground hover:scale-105 hover:shadow-sm"
                            >
                              <div className="text-sm font-medium leading-none">{item.name}</div>
                            </button>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}             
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
                        href={`/category/${item.slug}`}
                        className="text-sm text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 p-1 rounded"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              
            </div>
          </div>
        </div>
      )}

      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleLogout} className="bg-green-600 hover:bg-green-700 focus:ring-green-600">
              Confirm
            </AlertDialogAction>
            <AlertDialogCancel onClick={() => setLogoutDialogOpen(false)}>
              Cancel
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={confirmClearCart} onOpenChange={setConfirmClearCart}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to clear your cart?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={clearCart} className="bg-green-600 hover:bg-green-700 focus:ring-green-600">
              Confirm
            </AlertDialogAction>
            <AlertDialogCancel onClick={() => setConfirmClearCart(false)}>
              Cancel
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <LoadingOverlay
        isLoading={isPending || isLoggingOut}
        message={isLoggingOut ? "Logging out..." : "Loading..."}
      />
    </header>
  )
}
