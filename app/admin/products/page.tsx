"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import ProductsTable from "@/components/admin/products-table"
import ProductForm from "@/components/admin/product-form"
import { getAllProducts, createProduct, updateProduct, deleteProduct } from "@/features/products/actions"
import { toast } from "sonner"
import { CreateProductPayload, ProductDTO, UpdateProductPayload } from "@/features/products/types"
import { checkPermissionStateAndAct, notificationUnsupported, registerAndSubscribe, sendWebPush, unsubscribe } from "../../Push"
import { Button } from "@/components/ui/button"
import LoadingSpinner from "@/components/ui/loading-spinner"
import LoadingOverlay from "@/components/ui/loading-overlay"


export default function AdminProductDashboard() {
  const [deleteSomething, setDeleteSomething] = useState<string>("")

  const [products, setProducts] = useState<ProductDTO[]>([])
  const [isLoadingProducts, setIsLoadingProducts] = useState(true)
  const [productError, setProductError] = useState(null)

  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<ProductDTO | null>(null)

  const [unsupported, setUnsupported] = useState<boolean>(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);

  useEffect(() => {
    const isUnsupported = notificationUnsupported();
    setUnsupported(isUnsupported);
    if (isUnsupported) {
      return;
    }
    checkPermissionStateAndAct(setSubscription);
  }, []);


  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setIsLoadingProducts(true)
      setProductError(null)
      const productsData = await getAllProducts()
      setProducts(productsData)
    } catch (error: any) {
      console.error("Error loading products:", error)
      setProductError(error.message || "Failed to load products")
      toast.error(error.message || "Failed to load products")
    } finally {
      setIsLoadingProducts(false)
    }
  }

  const handleAddProduct = async (productData: CreateProductPayload) => {
    try {
      const newProduct = await createProduct(productData)
      setProducts((prevProducts) => [
        ...prevProducts,
        { ...newProduct, createdAt: newProduct.createdAt instanceof Date ? newProduct.createdAt : new Date(newProduct.createdAt) }
      ])
      setShowProductForm(false)

      handleNotificationPush("New Product Added", "New product information: "+ productData.brand + " - " + productData.name)

      toast.success("Product added successfully")
    } catch (error: any) {
      console.error("Error adding product:", error)
      toast.error(error.message || "Failed to add product")
    }
  }

  const handleEditProduct = async (productData: UpdateProductPayload) => {
    try {
      if (!editingProduct) {
        toast.error("No product selected for editing")
        return
      }
      const updatedProduct = await updateProduct(editingProduct.id, productData)
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === editingProduct.id ? { ...updatedProduct, createdAt: updatedProduct.createdAt instanceof Date ? updatedProduct.createdAt : new Date(updatedProduct.createdAt) } : product
        )
      )
      setEditingProduct(null)
      setShowProductForm(false)

      handleNotificationPush("Product Updated", "This product has been updated: "+ productData.brand + " - " + productData.name)

      toast.success("Product edited successfully")
    } catch (error: any) {
      console.error("Error editing product:", error)
      toast.error(error.message || "Failed to edit product")
    }
  }

  const handleDeleteProduct = async (productData: ProductDTO) => {
    try {
      setDeleteSomething("product")
      await deleteProduct(productData.id)
      setProducts(products.filter((product) => product.id !== productData.id))

      handleNotificationPush("Product Deleted", "This product has been deleted: "+ productData.brand + " - " + productData.name)

      toast.success("Product deleted successfully")
    } catch (error: any) {
      console.error("Error deleting product:", error)
      toast.error(error.message || "Failed to delete product")
    } finally {
      setDeleteSomething("")
    }
  }

  const handleNotificationPush = (title: string, message: string) => {
    if (unsupported) {
      toast.error("Web Push notifications are not supported in this browser")
      return
    }
    if (!message) {
      toast.error("Please enter a message to send")
      return
    }
    if (!subscription ){
      registerAndSubscribe(setSubscription)
    }

    sendWebPush(title, message)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your ClimbGear store</p>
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
                  ? () => unsubscribe(setSubscription) 
                  : () => registerAndSubscribe(setSubscription)
              }>
              {unsupported
                ? 'Notifications Unsupported'
                : subscription
                  ? 'Disable Notifications'
                  : 'Allow Notifications'
              }
            </Button>
              {unsupported
                ? 'Notifications Unsupported'
                : subscription
                  ? 'Notifications Allowed'
                  : 'Notifications Disabled'
              }
            </div>
        </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Products Management</h2>
                <button
                  onClick={() => {
                    setEditingProduct(null)
                    setShowProductForm(true)
                  }}
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2 transition-colors"
                  disabled={isLoadingProducts}
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </div>

              {showProductForm && (
                <ProductForm
                  product={editingProduct}
                  onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
                  onCancel={() => {
                    setShowProductForm(false)
                    setEditingProduct(null)
                  }}
                />
              )}

              {isLoadingProducts ? (
                <LoadingSpinner text="Loading products..." />
              ) : productError ? (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <p className="text-red-600">Error: {productError}</p>
                  <button
                    onClick={loadProducts}
                    disabled={isLoadingProducts}
                    className="mt-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <ProductsTable
                  products={products}
                  onEdit={(product) => {
                    setEditingProduct(product)
                    setShowProductForm(true)
                  }}
                  onDelete={handleDeleteProduct}
                />
              )}
            </div>

        <LoadingOverlay isLoading={deleteSomething !== ""} message={`Deleting ${deleteSomething}...`} />
      </div>
    </div>
  )
}
