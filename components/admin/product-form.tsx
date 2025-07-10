"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { categoryMapBySlug } from "@/constants/categories"
import { useLoading } from "@/hooks/use-loading"
import LoadingOverlay from "../ui/loading-overlay"
import { LoadingButton } from "../ui/loading-button"
import Image from "next/image"
import { get } from "react-hook-form"

interface ProductFormProps {
  product?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const { isLoading, withLoading } = useLoading()
  
  const getInitialFormData = (product?: any) => ({
    name: product?.name || "",
    brand: product?.brand || "",
    category: product?.category,
    price: product?.price?.toString() || "",
    stock: product?.stock || "",
    image: product?.image,
    description: product?.description || "",
    details: product?.details || "",
  });
  
  const [formData, setFormData] = useState(getInitialFormData(product))

  
  useEffect(() => {
    setFormData(getInitialFormData(product));
  }, [product]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0]
  if (!file) return

  try {
    const signatureRes = await fetch("/api/upload", { method: "POST" })
    const { timestamp, signature, apiKey, cloudName, folder } = await signatureRes.json()

    const form = new FormData()
    form.append("file", file)
    form.append("api_key", apiKey)
    form.append("timestamp", timestamp)
    form.append("signature", signature)
    form.append("folder", folder)

    const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: form,
    })

    const data = await uploadRes.json()
    setFormData({ ...formData, image: data.secure_url })
  } catch (err) {
    console.error("Upload failed", err)
  }
}

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await withLoading(async () => {
      await onSubmit({
        ...formData,
        price: Number.parseFloat(formData.price),
        stock: Number.parseInt(formData.stock),
      })
    })
  }

  return (
    <div className="relative">
    <Card>
      <CardHeader>
        <CardTitle>{product ? "Edit Product" : "Add New Product"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
                disabled={isLoading}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(categoryMapBySlug).map((category) => (
                    <SelectItem key={category.name} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stock *</Label>
              <Input
                id="stock"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand">Brand *</Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Image URL</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e)}
                disabled={isLoading}
              />
              {typeof formData.image === "string" && formData.image.startsWith("http") && (
                <Image
                  src={formData.image}
                  alt="Preview"
                  width={128}
                  height={128}
                  className="w-32 mt-2 rounded-md"
                />
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                disabled={isLoading}
              />
              </div>              
          </div>
          <div className="space-y-2">
            <Label htmlFor="details">Details</Label>
            <Textarea
              id="details"
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              rows={3}
              disabled={isLoading}
            />
          </div>
          <div className="flex gap-4">
            <LoadingButton
                type="submit"
                loading={isLoading}
                loadingText={product ? "Updating Product..." : "Creating Product..."}
            >
              {product ? "Update Product" : "Add Product"}
            </LoadingButton>
            <LoadingButton type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
              Cancel
            </LoadingButton>
          </div>
        </form>
      </CardContent>
    </Card>
      <LoadingOverlay
        isLoading={isLoading}
        message={product ? "Updating product..." : "Creating product..."}
        variant="overlay"
      />
    </div>
  )
}
