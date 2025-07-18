// context/WebPushContext.tsx
"use client"

import React, { createContext, useEffect, useState } from "react"
import {
  checkPermissionStateAndAct,
  notificationUnsupported,
  registerAndSubscribe,
  unsubscribe
} from "@/app/Push"
import { useSession } from "next-auth/react"
import { getUser } from "@/features/users/actions"
import { UserDTO } from "@/features/users/types"

type WebPushContextType = {
  subscription: PushSubscription | null
  unsupported: boolean
  register: () => void
  unregister: () => void
}

export const WebPushContext = createContext<WebPushContextType>({
    subscription: null,
    unsupported: false,
    register: () => {},
    unregister: () => {}
})

export const WebPushProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: session } = useSession()
  const [user, setUser] = useState<UserDTO | null>(null)
  const [subscription, setSubscription] = useState<PushSubscription | null>(null)
  const [unsupported, setUnsupported] = useState(false)

  // Obtener el usuario desde el session
  useEffect(() => {
    const fetchUser = async () => {
      if (session?.user?.id) {
        const user = await getUser(session.user.id)
        setUser(user)
      }
    }
    fetchUser()
  }, [session?.user])

  // Chequear soporte y suscripción
  useEffect(() => {
    const isUnsupported = notificationUnsupported()
    setUnsupported(isUnsupported)
    if (!isUnsupported && user?.id) {
      checkPermissionStateAndAct(user?.id, setSubscription)
    }
  }, [user])

  const register = () => {
    if (user?.id) {
      registerAndSubscribe(user.id, setSubscription)
    }
  }

  const unregister = () => {
    unsubscribe(setSubscription)
  }

  return (
    <WebPushContext.Provider value={{ subscription, unsupported, register, unregister }}>
      {children}
    </WebPushContext.Provider>
  )
}
