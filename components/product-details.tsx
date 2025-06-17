"use client"

import type React from "react"

import { useState, useContext } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { ChevronRight, Minus, Plus, ShoppingCart, Star, Heart, Share2, Truck, ArrowLeft } from "lucide-react"
import { CartContext } from "@/components/context/cart-context"
import { Product } from "../features/products/types"

interface ProductDetailsProps {
  product: Product
}

export default function ProductDetails( { product }: ProductDetailsProps) {
  const { addToCart } = useContext(CartContext)
  const [loading, setLoading] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")
  const [newComment, setNewComment] = useState("")  
  const [comments, setComments] = useState<
    Array<{
      id: number
      user: string
      avatar: string
      date: string
      rating: number
      text: string
    }>
  >([])

  const handleQuantityChange = (value: number) => {
    if (value >= 1 && value <= (product?.stock || 10)) {
      setQuantity(value)
    }
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.trim()) {
      const newCommentObj = {
        id: comments.length + 1,
        user: "Usuario",
        avatar: "",
        date: new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" }),
        rating: 5,
        text: newComment,
      }
      setComments([...comments, newCommentObj])
      setNewComment("")
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-muted-foreground">Loading product information...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <h2 className="text-2xl font-bold">Producto no encontrado</h2>
          <p className="mt-2 text-muted-foreground">El producto que buscas no existe o ha sido eliminado.</p>
          <Button asChild className="mt-4">
            <Link href="/">Volver a la tienda</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">
          Inicio
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <Link href={`/category/${product.category}`} className="hover:text-foreground">
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <span className="text-foreground font-medium truncate">{product.name}</span>
      </div>

      <Button variant="ghost" className="mb-4">
        <Link href="/" className="flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a la tienda
        </Link>
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border bg-white">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name || ''}
              fill
              className="object-contain p-4"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* {product.isNew && <Badge className="absolute top-4 left-4 bg-green-600">Nuevo</Badge>} */}
            {/* {product.discount > 0 && (
              <Badge variant="destructive" className="absolute top-4 right-4">
                -{product.discount}%
              </Badge>
            )} */}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square cursor-pointer rounded-md border bg-white hover:border-primary">
                <div className="relative h-full w-full">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={`${product.name} - Vista ${i + 1}`}
                    fill
                    className="object-contain p-2"
                    sizes="25vw"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs font-normal">
                {product.brand}
              </Badge>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <h1 className="text-3xl font-bold mt-2">{product.name}</h1>
            <div className="flex items-center mt-2">
              <div className="flex items-center">
                {/* {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < product.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                  />
                ))} */}
              </div>
              {/* <span className="ml-2 text-sm text-muted-foreground">({product.reviewCount} reseñas)</span> */}
            </div>
          </div>

          <div className="flex items-baseline space-x-3">
            {/* <span className="text-3xl font-bold">{formatCurrency(product.price * (1 - product.discount / 100))}</span>
            {product.discount > 0 && (
              <span className="text-xl text-muted-foreground line-through">{formatCurrency(product.price)}</span>
            )} */}
          </div>

          <Separator />

          {/* Stock and Shipping */}
          <div className="space-y-2">
            <div className="flex items-center text-sm">
              <div className={`h-3 w-3 rounded-full mr-2 ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`}></div>
              <span>{product.stock > 0 ? `En stock (${product.stock} disponibles)` : "Sin stock"}</span>
            </div>
            <div className="flex items-center text-sm">
              <Truck className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>Envío gratis en compras mayores a $50.000</span>
            </div>
          </div>

          {/* Color and Size Options (if applicable) */}
          {/* {product.colors && product.colors.length > 0 && (
            <div>
              <h3 className="text-sm font-medium mb-3">Color</h3>
              <div className="flex space-x-2">
                {product.colors.map((color) => (
                  <div
                    key={color.value}
                    className="relative h-8 w-8 rounded-full cursor-pointer border hover:border-primary"
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  ></div>
                ))}
              </div>
            </div>
          )} */}

          {/* {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="text-sm font-medium mb-3">Talle</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <div
                    key={size}
                    className="min-w-[3rem] h-10 px-3 flex items-center justify-center rounded border hover:border-primary cursor-pointer text-sm"
                  >
                    {size}
                  </div>
                ))}
              </div>
            </div>
          )} */}

          {/* Quantity Selector */}
          <div>
            <h3 className="text-sm font-medium mb-3">Cantidad</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => handleQuantityChange(Number.parseInt(e.target.value) || 1)}
                className="w-16 text-center"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button className="flex-1" size="lg" onClick={() => addToCart({product: product, quantity: quantity})} disabled={product.stock <= 0}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Agregar al carrito
            </Button>
            <Button variant="secondary" size="lg" className="flex-1">
              Comprar ahora
            </Button>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-12">
        <Tabs defaultValue="description" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Descripción</TabsTrigger>
            <TabsTrigger value="details">Detalles</TabsTrigger>
            <TabsTrigger value="reviews">Reseñas ({comments.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold mb-4">Descripción del producto</h3>
              <div dangerouslySetInnerHTML={{ __html: product.description || ''}} />
            </div>
          </TabsContent>
          <TabsContent value="details" className="mt-6">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold mb-4">Especificaciones técnicas</h3>
              <table className="w-full border-collapse">
                <tbody>
                  {/* {product.details.map((detail, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-muted/50" : ""}>
                      <td className="py-2 px-4 font-medium">{detail.name}</td>
                      <td className="py-2 px-4">{detail.value}</td>
                    </tr>
                  ))} */}
                </tbody>
              </table>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-8">
              <h3 className="text-xl font-semibold">Reseñas de clientes</h3>

              {/* Review Summary */}
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex flex-col items-center">
                  {/* <div className="text-5xl font-bold">{product.rating.toFixed(1)}</div> */}
                  <div className="flex mt-2">
                    {/* {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.round(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))} */}
                  </div>
                  {/* <div className="text-sm text-muted-foreground mt-1">{product.reviewCount} reseñas</div> */}
                </div>

                <div className="flex-1">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const percentage =
                      Math.round((comments.filter((c) => c.rating === star).length / comments.length) * 100) || 0

                    return (
                      <div key={star} className="flex items-center space-x-2 mb-1">
                        <div className="flex items-center space-x-1 w-12">
                          <span>{star}</span>
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5">
                          <div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
                        </div>
                        <span className="text-sm text-muted-foreground w-12">{percentage}%</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <Separator />

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((comment) => (
                  <Card key={comment.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <Avatar>
                            <AvatarImage src={comment.avatar || "/placeholder.svg"} alt={comment.user} />
                            <AvatarFallback>{comment.user.substring(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{comment.user}</div>
                            <div className="text-sm text-muted-foreground">{comment.date}</div>
                            <div className="flex mt-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < comment.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4">{comment.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Add Comment Form */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-lg font-medium mb-4">Deja tu comentario</h4>
                  <form onSubmit={handleAddComment}>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="comment" className="block text-sm font-medium mb-1">
                          Tu opinión
                        </label>
                        <Textarea
                          id="comment"
                          placeholder="Escribe tu comentario aquí..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          rows={4}
                          required
                        />
                      </div>
                      <Button type="submit">Enviar comentario</Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Productos relacionados</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Link href={`/product/${i + 1}`} key={i} className="group">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-white border group-hover:border-primary">
                <Image
                  src={`/placeholder.svg?height=300&width=300&text=Producto+${i + 1}`}
                  alt={`Producto relacionado ${i + 1}`}
                  fill
                  className="object-contain p-4 transition-transform group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="mt-2">
                <h3 className="font-medium text-sm group-hover:text-primary truncate">Producto relacionado {i + 1}</h3>
                <p className="text-sm text-muted-foreground">$19.999</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}