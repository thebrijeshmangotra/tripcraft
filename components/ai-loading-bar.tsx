'use client'

import { useState, useEffect } from 'react'
import { Progress } from '@/components/ui/progress'

interface AILoadingBarProps {
  isLoading: boolean
  duration?: number
}

export default function AILoadingBar({ isLoading, duration = 45000 }: AILoadingBarProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isLoading) {
      setProgress(0)
      return
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev
        return prev + Math.random() * 3
      })
    }, 500)

    return () => clearInterval(interval)
  }, [isLoading])

  useEffect(() => {
    if (isLoading) {
      const timeout = setTimeout(() => {
        setProgress(95)
      }, duration * 0.8)

      return () => clearTimeout(timeout)
    }
  }, [isLoading, duration])

  if (!isLoading) return null

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>AI Processing...</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="h-2" />
      <p className="text-xs text-muted-foreground text-center">
        {progress < 30 && "Initializing AI model..."}
        {progress >= 30 && progress < 60 && "Analyzing your preferences..."}
        {progress >= 60 && progress < 90 && "Generating recommendations..."}
        {progress >= 90 && "Finalizing your itinerary..."}
      </p>
    </div>
  )
}
