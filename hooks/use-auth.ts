"use client"

import { create } from "zustand"
import type { SessionUser } from "@/lib/auth"

interface AuthState {
  user: SessionUser | null
  isLoading: boolean
  setUser: (user: SessionUser | null) => void
  setLoading: (loading: boolean) => void
  signOut: () => Promise<void>
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  signOut: async () => {
    await fetch("/api/auth/signout", { method: "POST" })
    set({ user: null })
    window.location.href = "/signin"
  },
}))
