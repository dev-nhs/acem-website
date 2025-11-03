"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Benjamin Carrasco Huamani",
      career: "Estudiante de Ingeniería Industrial",
      image: "/images/testimonials/benjamin.webp",
      quote: "Gracias a ACEM logré ingresar a San Marcos. Los profesores son excelentes y la metodología realmente funciona. ¡Totalmente recomendado!",
      rating: 5,
    },
    {
      name: "Lopez Ytuguerr Rafaeli",
      career: "Estudiante de Medicina humana",
      image: "/images/testimonials/rafael.webp",
      quote: "La atención personalizada y el material de estudio me ayudaron mucho. Ahora soy parte de la familia sanmarquina.",
      rating: 5,
    },
    {
      name: "Edward Pastor Neyra",
      career: "Estudiante de Medicina Humana",
      image: "/images/testimonials/edwar.webp",
      quote: "ACEM no solo me preparó académicamente, sino que también me dio la confianza necesaria para rendir el examen de admisión.",
      rating: 5,
    },
    {
      name: "Kamyla Quispe Choque",
      career: "Estudiante de Medicina Humana",
      image: "/images/testimonials/kamyla.webp",
      quote: "Los simulacros semanales fueron clave para mi preparación. Me sentí completamente preparada el día del examen.",
      rating: 5,
    },
    {
      name: "Juan Vera Medina",
      career: "Estudiante de Medicina Humana",
      image: "/images/testimonials/juan.webp",
      quote: "El ambiente de estudio y la dedicación de los profesores hacen la diferencia. ¡Gracias por ayudarme a cumplir mi sueño!",
      rating: 5,
    },
    {
      name: "Juan Carlos Huaripaucar",
      career: "Estudiante de Medicina Humana",
      image: "/images/testimonials/huaripaucar.webp",
      quote: "La metodología es increíble. Cada clase me acercaba más a mi meta de ingresar a la universidad.",
      rating: 5,
    },
    {
      name: "Sofia Vaca Condori",
      career: "Estudiante de Medicina Humana",
      image: "/images/testimonials/sofia.webp",
      quote: "ACEM me brindó todas las herramientas necesarias. El material de estudio es excelente y los profesores muy dedicados.",
      rating: 5,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Avance automático cada 5 segundos
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonios" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">Testimonios ACEM</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            La mejor manera de conocer nuestra experiencia es a través de quienes ya la han vivido. Conoce las historias
            de éxito de nuestros egresados.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="bg-card border-border shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={testimonials[currentIndex].image || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
                    />
                    <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground p-1 rounded-full">
                      <Quote className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <blockquote className="text-lg text-muted-foreground mb-6 text-pretty">
                    "{testimonials[currentIndex].quote}"
                  </blockquote>

                  <div>
                    <div className="font-semibold text-foreground text-lg">{testimonials[currentIndex].name}</div>
                    <div className="text-primary font-medium">{testimonials[currentIndex].career}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center items-center gap-4 mt-8">
            <Button variant="outline" size="sm" onClick={prevTestimonial} className="rounded-full bg-transparent">
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? "bg-primary" : "bg-border"
                    }`}
                  aria-label={`Ver testimonio ${index + 1}`}
                />
              ))}
            </div>

            <Button variant="outline" size="sm" onClick={nextTestimonial} className="rounded-full bg-transparent">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}