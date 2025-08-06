import { create } from 'zustand'
import { User } from '@/shared/types'

interface UserStore {
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User) => void
  clearUser: () => void
  updateSubscription: (subscription: User['subscription']) => void
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isAuthenticated: false,
  
  setUser: (user) => set({ user, isAuthenticated: true }),
  
  clearUser: () => set({ user: null, isAuthenticated: false }),
  
  updateSubscription: (subscription) => set((state) => ({
    user: state.user ? { ...state.user, subscription } : null
  })),
}))