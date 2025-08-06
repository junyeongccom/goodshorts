import { create } from 'zustand'
import { UIState } from '@/shared/types'

interface UIStore extends UIState {
  setLoading: (loading: boolean) => void
  setCurrentSection: (section: string) => void
  toggleTheme: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  isLoading: false,
  currentSection: 'hero',
  theme: 'light',
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setCurrentSection: (section) => set({ currentSection: section }),
  
  toggleTheme: () => set((state) => ({ 
    theme: state.theme === 'light' ? 'dark' : 'light' 
  })),
}))