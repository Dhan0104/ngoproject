"use client"

import type React from "react"

import { useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading } = useAuth()

  useEffect(() => {
    async function loadSession() {
      try {
        const response = await fetch("/api/auth/session")
        const data = await response.json()
        setUser(data.user)
      } catch (error) {
        console.error("Failed to load session:", error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadSession()
  }, [setUser, setLoading])

  return <>{children}</>
}
