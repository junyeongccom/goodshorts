'use client'

import React from 'react'
import { cn } from '@/shared/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  hover = true,
  padding = 'md' 
}) => {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-accent-200 shadow-sm animate-smooth',
        {
          'hover:shadow-lg hover:-translate-y-1': hover,
          'p-4': padding === 'sm',
          'p-6': padding === 'md',
          'p-8': padding === 'lg',
        },
        className
      )}
    >
      {children}
    </div>
  )
}