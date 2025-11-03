"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface HeroImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
  sizes?: string
}

export function HeroImage({ 
  src, 
  alt, 
  className, 
  priority = true,
  sizes = "100vw"
}: HeroImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  return (
    <div className="relative w-full h-full">
      {/* Placeholder mientras carga */}
      {!isLoaded && !hasError && (
        <div 
          className="absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted animate-pulse rounded-xl"
        />
      )}
      
      <Image
        src={src}
        alt={alt}
        fill
        className={cn(
          "transition-opacity duration-300 object-contain rounded-xl",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        priority={priority}
        loading="eager"
        decoding="sync"
        sizes={sizes}
        quality={85}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true)
          setIsLoaded(true)
        }}
      />
    </div>
  )
}