"use client"

import { useState, useEffect, useRef } from "react"
import { CriticalImage } from "@/components/ui/critical-image"
import { Heading } from "@/components/ui/heading"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award } from "lucide-react"

const members = [
  { name: "Juan Carlos Huaripaucar", img: "/images/testimonials/huaripaucar.webp" },
  { name: "Benjamin", img: "/images/testimonials/benjamin.webp" },
  { name: "Edwar", img: "/images/testimonials/edwar.webp" },
  { name: "Kamyla", img: "/images/testimonials/kamyla.webp" },
  { name: "Rafael", img: "/images/testimonials/rafael.webp" },
  { name: "Sofia", img: "/images/testimonials/sofia.webp" },
  { name: "Juan", img: "/images/testimonials/juan.webp" },
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const total = members.length
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const [imgSize, setImgSize] = useState({ width: 400, height: 500 })

  // Cambio automático cada 4 segundos
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, 4000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [total])

  // Ajusta el tamaño del contenedor al de la imagen
  const handleImgLoad = () => {
    // Lógica de carga completada
  }

  return (
    <section id="inicio" className="relative bg-gradient-to-br from-background to-muted py-10 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Texto */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Award className="h-4 w-4" />
              60+ años de experiencia
            </div>

            <Heading 
              level={1} 
              className="text-foreground mb-6"
            >
              Tu ingreso a <span className="text-primary">San Marcos</span> comienza aquí
            </Heading>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Academia del Centro de Estudiantes de Medicina con la más alta tasa de ingresantes a UNMSM. Preparación
              integral con metodología probada y docentes especializados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90" 
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Inscríbete ahora en ACEM"
              >
                Inscríbete Ahora
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => document.getElementById('programas')?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Ver programas académicos disponibles"
              >
                Ver Programas
              </Button>
            </div>

            <div className="flex items-center gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Estudiantes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25%+</div>
                <div className="text-sm text-muted-foreground">Ingresantes Medicina</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">60+</div>
                <div className="text-sm text-muted-foreground">Años de Experiencia</div>
              </div>
            </div>
          </div>

          {/* Slider de imágenes */}
          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <div
              className="relative bg-primary/10 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden border-4 border-white"
              style={{
                width: "100%",
                maxWidth: 380,
                minHeight: 420,
                aspectRatio: "3/4",
                padding: 0,
              }}
            >
              <CriticalImage
                src={members[current].img}
                alt={`Estudiante exitoso ${members[current].name} de ACEM`}
                width={380}
                height={420}
                className="w-full h-full object-cover rounded-xl transition-all duration-500"
                priority={true}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
              />
              {/* Paginación tipo líneas */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Navegación de estudiantes">
                {members.map((member, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 outline-none ${current === idx
                        ? "bg-white w-8"
                        : "bg-white/50 w-4"
                      }`}
                    aria-label={`Ver estudiante ${member.name}`}
                    aria-selected={current === idx}
                    role="tab"
                    type="button"
                    onFocus={(e) => e.target.blur()}
                  />
                ))}
              </div>
            </div>
          </div>
          {/* Fin slider */}
        </div>
      </div>
    </section>
  )
}