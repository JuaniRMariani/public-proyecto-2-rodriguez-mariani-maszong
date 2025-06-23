"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserRole } from "@/constants/userRole"
import { useLoading } from "@/hooks/use-loading"
import LoadingOverlay from "../ui/loading-overlay"
import { LoadingButton } from "../ui/loading-button"

interface UserFormProps {
  user?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function UserForm({ user, onSubmit, onCancel }: UserFormProps) {
  const { isLoading, withLoading } = useLoading()
  const [formData, setFormData] = useState({
    username: user?.username || "",
    name: user?.name || "",
    password: user?.password || "",
    email: user?.email || "",
    provider: user?.provider || "local",
    role: user?.role || "user",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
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
        <form onSubmit={handleSubmit} className="space-y-4">          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                disabled={isLoading} 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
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
