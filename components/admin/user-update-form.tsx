"use client"

import type React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserRole } from "@/constants/userRole"
import { useLoading } from "@/hooks/use-loading"
import LoadingOverlay from "../ui/loading-overlay"
import { LoadingButton } from "../ui/loading-button"
import { updateUserSchema, UpdateUserInput } from "@/features/users/schema"

interface UserFormProps {
  user?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function UserUpdateForm({ user, onSubmit, onCancel }: UserFormProps) {
  const { isLoading, withLoading } = useLoading()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<UpdateUserInput>({
    resolver: zodResolver(updateUserSchema) as any,
    defaultValues: {
      username: user?.username || "",
      name: user?.name || "",
      email: user?.email || "",
      provider: user?.provider || "local",
      role: user?.role || "user",
    }
  })

  const watchedRole = watch("role")

  const submitHandler = async (formData: UpdateUserInput) => {
    await withLoading(async () => {
      await onSubmit(formData)
    })
  }

  return (
    <div className="relative">
    <Card>
      <CardHeader>
        <CardTitle>{"Edit User"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username *</Label>
              <Input
                id="username"
                {...register("username")}
                disabled={isLoading} 
              />
              {errors.username && <p className="text-sm text-red-500">{errors.username.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                {...register("name")}
                disabled={isLoading}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
               {...register("email")}
               disabled={isLoading}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role *</Label>
              <Select value={watchedRole} onValueChange={(value) => setValue("role", value)} disabled={isLoading} required>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(UserRole).map((role) => (
                    <SelectItem key={String(role)} value={String(role)}>
                      {String(role)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role && <p className="text-sm text-red-500">{errors.role.message}</p>}
            </div>
            <div className="space-y-2">
              
            </div>
          </div>
          <div className="flex gap-4">
            <LoadingButton
                type="submit"
                loading={isLoading}
                loadingText={user ? "Updating User..." : "No user selected"}
              >
                {user ? "Update User" : "No user selected"}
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
        message={user ? "Updating user..." : "No user selected"}
        variant="overlay"
      />
  </div>
  )
}
