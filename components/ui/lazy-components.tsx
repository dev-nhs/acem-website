"use client"

import React, { lazy, Suspense } from "react"
import { IntersectionObserver } from "./intersection-observer"

// Lazy loading de componentes pesados
const ParticlesBg = lazy(() => import("@/components/particlesBg"))

// Componente de loading mejorado
const ComponentLoader = ({ children }: { children: React.ReactNode }) => (
  <div className="animate-pulse bg-muted h-20 w-full rounded-lg flex items-center justify-center">
    <span className="text-muted-foreground text-sm sr-only">Cargando sección...</span>
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
)

// Skeleton específico para secciones
const SectionSkeleton = () => (
  <div className="py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-muted rounded w-1/3 mx-auto"></div>
        <div className="space-y-3">
          <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
          <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded"></div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

// Componente optimizado para cargar secciones bajo demanda con Intersection Observer
const LazySection = ({ 
  children, 
  fallback,
  rootMargin = "100px" // Cargar 100px antes de que sea visible
}: { 
  children: React.ReactNode
  fallback?: React.ReactNode
  rootMargin?: string
}) => (
  <IntersectionObserver 
    rootMargin={rootMargin}
    fallback={fallback || <SectionSkeleton />}
  >
    <Suspense fallback={fallback || <ComponentLoader>{children}</ComponentLoader>}>
      {children}
    </Suspense>
  </IntersectionObserver>
)

export { ParticlesBg, LazySection }