export interface User {
  id: string
  name: string
  email: string
  role: 'lawyer' | 'admin'
  subscription: 'basic' | 'premium' | 'enterprise'
}

export interface VideoTemplate {
  id: string
  title: string
  description: string
  category: string
  thumbnail: string
  duration: number
  tags: string[]
}

export interface GenerationRequest {
  id: string
  userId: string
  templateId: string
  content: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  createdAt: Date
  completedAt?: Date
  videoUrl?: string
}

export interface ServiceFeature {
  id: string
  title: string
  description: string
  icon: string
  benefits: string[]
}

export interface PricingPlan {
  id: string
  name: string
  price: number
  period: 'month' | 'year'
  features: string[]
  popular?: boolean
}

export interface UIState {
  isLoading: boolean
  currentSection: string
  theme: 'light' | 'dark'
}