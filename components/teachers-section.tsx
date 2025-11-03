// ...existing code...
"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "./ui/button"

const teachers = [
  {
    name: "Prof. Alex Torres",
    subject: "Biología",
    img: "/images/teachers/alex_torres.webp",
    bio: "Especialista en biología molecular y celular, con experiencia en la enseñanza preuniversitaria.",
  },
  {
    name: "Prof. Carlos Valdiviezo",
    subject: "Anatomía",
    img: "/images/teachers/carlos_valdiviezo.webp",
    bio: "Docente de anatomía humana, reconocido por su enfoque práctico y didáctico.",
  },
  {
    name: "Prof. Dilmar Alvarado",
    subject: "Lenguaje",
    img: "/images/teachers/dilmar_alvarado.webp",
    bio: "Docente en lingüística, experto en comprensión lectora y redacción.",
  },
  {
    name: "Prof. Elias Galarza",
    subject: "Historia del Perú",
    img: "/images/teachers/elias_galarza.webp",
    bio: "Docente con experiencia en procesos clave y preparación preuniversitaria.",
  },
  {
    name: "Prof. William Rios",
    subject: "Habilidad Verbal",
    img: "/images/teachers/william_rios.webp",
    bio: "Docente especialista en razonamiento verbal y estrategias para exámenes de admisión.",
  },
]

export function TeachersSection() {
  const [current, setCurrent] = useState(0)
  const total = teachers.length
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Cambio automático cada 5 segundos
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [total])

  const prevSlide = () => setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1))
  const nextSlide = () => setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1))

  return (
    <section id="profesores" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold mb-2">Nuestro Equipo Docente</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Profesores con amplia experiencia y vocación, comprometidos con tu ingreso a la universidad.
          </p>
        </div>
        
        {/* Carrusel centrado (reemplaza el <a> estático) */}
        <div className="flex justify-center">
          <a
            className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
              <img
                src={teachers[current].img}
                alt={teachers[current].name}
                className="object-cover w-full rounded-t-lg h-120 md:h-auto md:w-58 md:rounded-none md:rounded-s-lg"
              />


            <div className="flex flex-col justify-between p-4 leading-normal">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {teachers[current].name}
              </h5>
              <p className="mb-3 text-base font-semibold text-secondary">
                {teachers[current].subject}
              </p>
              <p className="mb-0 text-base text-muted-foreground">{teachers[current].bio}</p>
            </div>
          </a>
        </div>

        {/* Controles centrados abajo (botones + puntos) */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            type="button"
            aria-label="Anterior"
            className="w-10 h-10 rounded-full bg-white border shadow flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {teachers.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                type="button"
                aria-label={`Ver docente ${idx + 1}`}
                className={`transition-all rounded-full ${current === idx ? "w-3 h-3 bg-primary" : "w-3 h-3 bg-gray-300"}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            type="button"
            aria-label="Siguiente"
            className="w-10 h-10 rounded-full bg-white border shadow flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
// ...existing code...