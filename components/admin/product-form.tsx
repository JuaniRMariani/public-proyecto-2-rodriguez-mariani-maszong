"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { categoryMapBySlug } from "@/constants/categories" // Asegúrate de que este path sea correcto
import { useLoading } from "@/hooks/use-loading" // Asegúrate de que este hook exista y funcione
import LoadingOverlay from "../ui/loading-overlay"
import { LoadingButton } from "../ui/loading-button"
import Image from "next/image"
import { Checkbox } from "@/components/ui/checkbox" // Importar Checkbox
import { toast } from "sonner" // Asegúrate de que sonner esté configurado
import LoadingSpinner from "../ui/loading-spinner"

// Definición de tipos para formData
interface ProductFormFields {
  name: string
  brand: string
  category?: string // Ahora es opcional ya que Gemini lo puede inferir
  price: string // Mantener como string para el input, convertir a number al enviar
  stock: string // Mantener como string para el input, convertir a number al enviar
  image?: string // URL de la imagen de Cloudinary
  description: string
  details: string
}

interface ProductFormProps {
  product?: any // Considera usar un tipo más específico si tienes ProductDTO
  onSubmit: (data: any) => void
  onCancel: () => void
}

// Campos disponibles para autogeneración
const ALL_PRODUCT_FIELDS = [
  { id: "name", label: "Name" },
  { id: "brand", label: "Brand" },
  { id: "price", label: "Price" },
  { id: "stock", label: "Stock" },
  { id: "description", label: "Description" },
  { id: "details", label: "Details" },
] as const;

type FieldKey = typeof ALL_PRODUCT_FIELDS[number]['id'];

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const { isLoading, withLoading } = useLoading();
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFields, setSelectedFields] = useState<Set<FieldKey>>(new Set());
  const [uploadingImage, setUploadingImage] = useState(false);

  const getInitialFormData = (productData?: any): ProductFormFields => ({
    name: productData?.name || "",
    brand: productData?.brand || "",
    category: productData?.category || undefined, // undefined para que Select muestre placeholder
    price: productData?.price?.toString() || "",
    stock: productData?.stock?.toString() || "", // Convertir a string para el input
    image: productData?.image || "",
    description: productData?.description || "",
    details: productData?.details || "",
  });

  const [formData, setFormData] = useState<ProductFormFields>(getInitialFormData(product));

  useEffect(() => {
    setFormData(getInitialFormData(product));
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      category: value,
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const signatureRes = await fetch("/api/upload", { method: "POST" });
      const { timestamp, signature, apiKey, cloudName, folder } = await signatureRes.json();

      const form = new FormData();
      form.append("file", file);
      form.append("api_key", apiKey);
      form.append("timestamp", timestamp);
      form.append("signature", signature);
      form.append("folder", folder);

      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: form,
      });

      const data = await uploadRes.json();
      if (data.secure_url) {
        setFormData((prev) => ({ ...prev, image: data.secure_url }));
        toast.success("Imagen subida a Cloudinary!");
      } else {
        throw new Error("No se obtuvo URL segura de Cloudinary.");
      }
    } catch (err: any) {
      console.error("Upload failed", err);
      toast.error(err.message || "Fallo la subida de la imagen.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleFieldSelect = (fieldId: FieldKey, checked: boolean) => {
    setSelectedFields((prev) => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(fieldId);
      } else {
        newSet.delete(fieldId);
      }
      return newSet;
    });
  };

  const handleGenerateDetailsFromImage = async () => {
    if (!formData.image || !formData.image.trim()) {
      toast.error("Please upload or paste the URL of an image before generating details.");
      return;
    }
    if (selectedFields.size === 0) {
      toast.error("Please select at least one field to generate.");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageUrl: formData.image,
          fieldsToGenerate: Array.from(selectedFields),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error when generating product details.");
      }

      const generatedDetails: Partial<ProductFormFields> = await response.json();
      console.log("Generated details:", generatedDetails);

      setFormData((prev) => {
        const newFormData = { ...prev };
        selectedFields.forEach(field => {
          if (generatedDetails.hasOwnProperty(field)) {
            if (field === "price" && typeof generatedDetails.price === 'number') {
                newFormData.price = generatedDetails.price; // Aseguramos que el precio tenga dos decimales
            } else if (field === "stock" && typeof generatedDetails.stock === 'number') {
                newFormData.stock = generatedDetails.stock;
            } else {
                (newFormData as any)[field] = (generatedDetails as any)[field];
            }
          }
        });
        return newFormData;
      });

      toast.success("Details generated successfully with Gemini!");
    } catch (error: any) {
      console.error("Error generating product details with Gemini:", error);
      toast.error(error.message || "Failed to generate product details.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await withLoading(async () => {
      await onSubmit({
        ...formData,
        price: Number.parseFloat(formData.price),
        stock: Number.parseInt(formData.stock),
      });
    });
  };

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
                <Label htmlFor="image">Image Upload (Cloudinary)</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isLoading || isGenerating} // Deshabilitar durante la subida o generación
                />
                {formData.image && formData.image.startsWith("http") && (
                  <>
                    <Image
                      src={formData.image}
                      alt="Product Preview"
                      width={128}
                      height={128}
                      className="w-32 h-32 object-cover mt-2 rounded-md"
                    />
                    <p className="text-sm text-gray-500 truncate">{formData.image}</p>
                  </>
                )}
              </div>
              {uploadingImage && (
                <div className="space-y-2">
                  <LoadingSpinner text={uploadingImage ? "Subiendo imagen..." : "Imagen subida"} />
                </div>
              )}
              {/* Sección de autogeneración con Gemini */}
              <div className="space-y-2 col-span-1 md:col-span-2 bg-gray-50 p-4 rounded-md border border-gray-200">
                <Label className="text-lg font-medium">Autogenerate fields with Gemini:</Label>
                <p className="text-sm text-gray-600 mb-3">
                  Select the fields you want to generate based on the uploaded image.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {ALL_PRODUCT_FIELDS.map((field) => (
                    <div key={field.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`checkbox-${field.id}`}
                        checked={selectedFields.has(field.id)}
                        onCheckedChange={(checked) => handleFieldSelect(field.id, !!checked)}
                        disabled={isGenerating || !formData.image} 
                      />
                      <Label htmlFor={`checkbox-${field.id}`}>{field.label}</Label>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <LoadingButton
                    type="button"
                    onClick={handleGenerateDetailsFromImage}
                    loading={isGenerating}
                    loadingText="Generando..."
                    disabled={!formData.image || selectedFields.size === 0 || isLoading}
                  >
                    Generar con Gemini
                  </LoadingButton>
                </div>
              </div>

              {/* Campos del formulario */}
              <div className="space-y-2">
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading || isGenerating}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={handleSelectChange}
                  disabled={isLoading || isGenerating}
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
                  onChange={handleChange}
                  disabled={isLoading || isGenerating}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Stock *</Label>
                <Input
                  id="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleChange}
                  disabled={isLoading || isGenerating}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Brand *</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  disabled={isLoading || isGenerating}
                  required
                />
              </div>
            </div> {/* Fin grid de 2 columnas */}

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                disabled={isLoading || isGenerating}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Details</Label>
              <Textarea
                id="details"
                value={formData.details}
                onChange={handleChange}
                rows={3}
                disabled={isLoading || isGenerating}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <LoadingButton
                type="submit"
                loading={isLoading}
                loadingText={product ? "Updating Product..." : "Creating Product..."}
                disabled={isGenerating} // No permitir enviar si Gemini está generando
              >
                {product ? "Update Product" : "Add Product"}
              </LoadingButton>
              <LoadingButton type="button" variant="outline" onClick={onCancel} disabled={isLoading || isGenerating}>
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
  );
}