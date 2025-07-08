"use client"

import { signIn, signOut, useSession } from "next-auth/react"
import { createContext, type ReactNode } from "react"

interface AuthContextType {
  isLoggedIn: boolean
  username: string
  login: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>
  loginWithGoogle: () => Promise<{ ok: boolean; error?: string }>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  username: "",
  login: async () => ({ ok: false }),
  loginWithGoogle: async () => ({ ok: false }),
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
      if (result?.error) {
        return { ok: false, error: result.error };
      }
      return { ok: true };
    } catch (error) {
      return { ok: false, error: 'Error en login' };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signIn('google', { redirect: false });
      if (result?.error) {
        console.error('Error en login con Google:', result.error);
        return { ok: false, error: result.error };
      }
      return { ok: true };
    } catch (error) {
      console.error('Error en login con Google:', error);
      return { ok: false, error: 'Error en login con Google' };
    }
  };

  const logout = async () => {
    try{
      await signOut({ redirect: false });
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
