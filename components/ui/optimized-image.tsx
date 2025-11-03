"use client"

import { useState, forwardRef } from "react"
import Image, { ImageProps } from "next/image"
import { cn } from "@/lib/utils"

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad'> {
  fallback?: string
  showSkeleton?: boolean
  skeletonClassName?: string
  onLoadComplete?: () => void
}

export const OptimizedImage = forwardRef<HTMLImageElement, OptimizedImageProps>(
  ({ 
    className, 
    fallback, 
    showSkeleton = true, 
    skeletonClassName,
    onLoadComplete,
    alt,
    ...props 
  }, ref) => {
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    const handleLoad = () => {
      setIsLoading(false)
      onLoadComplete?.()
    }

    const handleError = () => {
      setIsLoading(false)
      setHasError(true)
    }

    if (hasError && fallback) {
      return (
        <Image
          {...props}
          ref={ref}
          src={fallback}
          alt={alt}
          className={className}
          onLoad={handleLoad}
        />
      )
    }

    return (
      <div className="relative">
        {/* skeleton loading state for better UX */}
        {isLoading && showSkeleton && (
          <div 
            className={cn(
              "absolute inset-0 bg-muted animate-pulse rounded-lg",
              skeletonClassName
            )}
          />
        )}
        <Image
          {...props}
          ref={ref}
          alt={alt}
          className={cn(
            className,
            isLoading ? "opacity-0" : "opacity-100",
            "transition-opacity duration-300"
          )}
          onLoad={handleLoad}
          onError={handleError}
          loading={props.priority ? "eager" : "lazy"}  // lazy loading implementation
          decoding="async"
        />
      </div>
    )
  }
)

OptimizedImage.displayName = "OptimizedImage"