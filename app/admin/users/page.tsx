"use client"

import { useState, useEffect } from "react"
import UsersTable from "@/components/admin/users-table"
import { getAllUsers, createUser, updateUser, deleteUser } from "@/features/users/actions"
import { toast } from "sonner"
import { CreateUserPayload, UpdateUserPayload, UserDTO } from "@/features/users/types"
import { checkPermissionStateAndAct, notificationUnsupported, registerAndSubscribe, sendWebPush, unsubscribe } from "../../Push"
import { Button } from "@/components/ui/button"
import LoadingSpinner from "@/components/ui/loading-spinner"
import UserCreationForm from "@/components/admin/user-creation-form"
import UserUpdateForm from "@/components/admin/user-update-form"
import LoadingOverlay from "@/components/ui/loading-overlay"
import { Plus } from "lucide-react"


export default function AdminDashboard() {
  const [deleteSomething, setDeleteSomething] = useState<string>("")

  const [users, setUsers] = useState<UserDTO[]>([])
  const [isLoadingUsers, setIsLoadingUsers] = useState(true)
  const [userError, setUserError] = useState<string | null>(null)

  const [showUserForm, setShowUserForm] = useState(false)
  const [editingUser, setEditingUser] = useState<UserDTO | null>(null)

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
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setIsLoadingUsers(true)
      setUserError(null)
      const usersData = await getAllUsers()
      setUsers(usersData)
    } catch (error: any) {
      console.error("Error loading users:", error)
      setUserError(error.message || "Failed to load users")
      toast.error(error.message || "Failed to load users")
    } finally {
      setIsLoadingUsers(false)
    }
  }


  const handleAddUser = async (userData:  CreateUserPayload) => {
    try {
      const newUser = await createUser(userData)

      setUsers((prevUsers) => [...prevUsers, newUser])
      setShowUserForm(false)

      handleNotificationPush("New User Added", "New user information: "+ userData.username + " - " + userData.email)
      
      toast.success("User created successfully")
    } catch (error: any) {
      console.error("Error creating user:", error)
      toast.error(error.message ||"Failed to create user")
    }
  }

  const handleEditUser = async (userData: UpdateUserPayload) => {
    if (!editingUser) {
      toast.error("No user selected for editing")
      return
    }
    try {
      const updatedUser = await updateUser(editingUser.id, userData)

      setUsers((prevUsers) => prevUsers.map((user) => (user.id === editingUser.id ? updatedUser : user)))
      setEditingUser(null)
      setShowUserForm(false)

      handleNotificationPush("User Updated", "This user has been updated: "+ userData.username + " - " + userData.email)

      toast.success("User updated successfully")
    } catch (error: any) {
      console.error("Error updating user:", error)
      toast.error(error.message || "Failed to update user")
    }
  }

  const handleDeleteUser = async (userData: UserDTO) => {
    try {
      setDeleteSomething("user")
      await deleteUser(userData.id)
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userData.id))

      handleNotificationPush("User Deleted", "This user has been deleted: "+ userData.username + " - " + userData.email)

      toast.success("User deleted successfully")
    } catch (error : any) {
      console.error("Error deleting user:", error)
      toast.error(error.message || "Failed to delete user")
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
            <h2 className="text-2xl font-bold">Users Management</h2>
            <button
              onClick={() => {
                setEditingUser(null)
                setShowUserForm(true)
              }}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 flex items-center gap-2 transition-colors"
              disabled={isLoadingUsers}
            >
              <Plus className="h-4 w-4" />
              Add User
            </button>
          </div>

          {showUserForm && (
            editingUser ? (
              <UserUpdateForm
                user={editingUser}
                onSubmit={handleEditUser}
                onCancel={() => {
                  setShowUserForm(false)
                  setEditingUser(null)
                }}
              />
            ) : (
              <UserCreationForm
                onSubmit={handleAddUser}
                onCancel={() => {
                  setShowUserForm(false)
                }}
              />
            )
          )}

          {isLoadingUsers ? (
            <LoadingSpinner text="Loading users..." />
          ) : userError ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-600">Error: {userError}</p>
              <button
                onClick={loadUsers}
                className="mt-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : (
            <UsersTable
              users={users}
              onEdit={(user) => {
                setEditingUser(user)
                setShowUserForm(true)
              }}
              onDelete={handleDeleteUser}
            />
          )}
        </div>
        <LoadingOverlay isLoading={deleteSomething !== ""} message={`Deleting ${deleteSomething}...`} />
      </div>
    </div>
  )
}
