"use client"

import { signIn, signOut, useSession } from "next-auth/react"
import { createContext, type ReactNode } from "react"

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
  const { data: session, status } = useSession();
  const isLoggedIn = status === 'authenticated';
  const username = session?.user?.name || '';

  const login = async (username: string, password: string) => {
    try {
      const result = await signIn('credentials', {
        redirect: false,
        username,
        password,
      });
      return !!result?.ok;
    } catch (error) {
      console.error('Error en login:', error);
      return false;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signIn('google', { redirect: false });
      return !!result?.ok;
    } catch (error) {
      console.error('Error en login con Google:', error);
      return false;
    }
  };

  const logout = async () => {
    try{
      await signOut({ redirect: false });
      console.error('Cerro sesion correctamente:');
    }catch (error) {
      console.error('Error en logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, login, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
