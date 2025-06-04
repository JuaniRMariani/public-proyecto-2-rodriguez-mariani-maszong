"use client"

import { createContext, useState, type ReactNode } from "react"

interface AuthContextType {
  isLoggedIn: boolean
  username: string
  login: (username: string, password: string) => Promise<boolean>
  loginWithGoogle: () => Promise<boolean>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  username: "",
  login: async () => false,
  loginWithGoogle: async () => false,
  logout: () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")

  const login = async (username: string, password: string) => {
    // Simulate API call
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        setIsLoggedIn(true)
        setUsername(username)
        resolve(true)
      }, 500)
    })
  }

  const loginWithGoogle = async () => {
    // Simulate Google login
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        setIsLoggedIn(true)
        setUsername("Google User")
        resolve(true)
      }, 500)
    })
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUsername("")
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, login, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
