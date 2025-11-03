"use client"

import { useEffect } from 'react'

export function ResourcePreloader() {
  useEffect(() => {
    // Solo precargar imágenes después de un delay, fuentes ya están en <head>
    const preloadCarouselImages = () => {
      const images = [
        '/images/testimonials/benjamin.webp',
        '/images/testimonials/edwar.webp',
        '/images/testimonials/kamyla.webp',
        '/images/testimonials/rafael.webp',
        '/images/testimonials/sofia.webp',
        '/images/testimonials/juan.webp',
      ]

      images.forEach((src) => {
        const link = document.createElement('link')
        link.rel = 'prefetch'
        link.href = src
        link.as = 'image'
        document.head.appendChild(link)
      })
    }

    // Precargar imágenes después de 1 segundo
    const timer = setTimeout(preloadCarouselImages, 1000)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  return null
}