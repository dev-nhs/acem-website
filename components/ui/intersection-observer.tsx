"use client"

import { useEffect, useRef, useState, ReactNode } from 'react'

interface IntersectionObserverProps {
  children: ReactNode
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
  fallback?: ReactNode
}

export function IntersectionObserver({
  children,
  threshold = 0.1,
  rootMargin = '50px',
  triggerOnce = true,
  fallback = null
}: IntersectionObserverProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.disconnect()
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      {
        threshold,
        rootMargin
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, triggerOnce])

  return (
    <div ref={ref}>
      {isVisible ? children : fallback}
    </div>
  )
}