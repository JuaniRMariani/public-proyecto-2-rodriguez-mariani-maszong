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
import { createUserSchema, CreateUserInput } from "@/features/users/schema"

interface UserFormProps {
  user?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function UserForm({ user, onSubmit, onCancel }: UserFormProps) {
  const { isLoading, withLoading } = useLoading()
  // const [formData, setFormData] = useState({
  //   username: user?.username || "",
  //   name: user?.name || "",
  //   password: user?.password || "",
  //   email: user?.email || "",
  //   provider: user?.provider || "local",
  //   role: user?.role || "user",
  // })
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema) as any,
    defaultValues: {
      username: user?.username || "",
      name: user?.name || "",
      password: user?.password || "",
      email: user?.email || "",
      provider: user?.provider || "local",
      role: user?.role || "user",
    }
  })

  const watchedRole = watch("role")

  const submitHandler = async (formData: CreateUserInput) => {
    await withLoading(async () => {
      await onSubmit(formData)
    })
  }

  return (
    <div className="relative">
    <Card>
      <CardHeader>
        <CardTitle>{user ? "Edit User" : "Add New User"}</CardTitle>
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
                required
              />
              {errors.username && <p className="text-sm text-red-500">{errors.username.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                {...register("name")}
                disabled={isLoading}
                required
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                {...register("password")}
                disabled={isLoading}
                required
              />
              {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
               {...register("email")}
               disabled={isLoading}
                required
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
                loadingText={user ? "Updating User..." : "Creating User..."}
              >
                {user ? "Update User" : "Add User"}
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
        message={user ? "Updating user..." : "Creating user..."}
        variant="overlay"
      />
  </div>
  )
}
