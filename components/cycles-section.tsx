"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, ArrowRight, X, Star } from "lucide-react"

const initialCycles = [
  {
    title: "Semestral Extraordinario 2025",
    description: "Preparación intensiva para el próximo examen de admisión.",
    duration: "4 meses",
    schedule: "Lun-Sab 8:00 a.m - 2:00 p.m",
    capacity: "40+ estudiantes activos",
    status: "Inscripciones Abiertas",
    featured: true,
    image: "/images/cycles/ciclo_semestral.webp",
    details: "Incluye simulacros semanales, material actualizado y asesoría personalizada.",
  },
  {
    title: "Ciclo Anual 2025",
    description: "Formativo, ideal para quienes inician su preparación.",
    duration: "10 meses",
    schedule: "Lun-Sab 08:00 a.m - 2:00 p.m",
    capacity: "100+ estudiantes activos",
    status: "Disponible",
    featured: false,
    image: "/images/cycles/ciclo_anual.webp",
    details: "Enfoque en fundamentos, talleres de reforzamiento y seguimiento académico.",
  },
  {
    title: "Repaso Intensivo",
    description: "Refuerza conocimientos antes del examen.",
    duration: "3 meses",
    schedule: "Lun-Sab 8:00 a.m - 2:00 p.m",
    capacity: "50+ estudiantes activos",
    status: "Últimas Vacantes",
    featured: false,
    image: "/images/cycles/ciclo_repaso.webp",
    details: "Clases dinámicas, resolución de exámenes previos y tutorías grupales.",
  },
  {
    title: "Ciclo Virtual Semestral",
    description: "Modalidad online para estudiantes con experiencia previa.",
    duration: "4 meses",
    schedule: "Clases en vivo",
    capacity: "Online",
    status: "Próximamente",
    featured: false,
    image: "/images/cycles/ciclo_semestral.webp",
    details: "Acceso a plataforma virtual, grabaciones y foros de consulta.",
  },
  {
    title: "Ciclo Virtual Escolar 2025",
    description: "Preparación temprana para estudiantes de 4° y 5° de secundaria.",
    duration: "6 meses",
    schedule: "Lun-Vie 3:00 p.m - 8:30 p.m",
    capacity: "35+ estudiantes activos online",
    status: "Inscripciones Abiertas",
    featured: false,
    image: "/images/cycles/ciclo_escolar.webp",
    details: "Enseñanza adaptada, orientación vocacional y talleres motivacionales.",
  },
  {
    title: "Semi Anual",
    description: "Preparación especializada para postulantes con experiencia.",
    duration: "4 meses",
    schedule: "Lun-Sab 8:00 a.m - 2:00 p.m",
    capacity: "25+ estudiantes activos",
    status: "Inscripciones Abiertas",
    featured: false,
    image: "/images/cycles/ciclo_semianual.webp",
    details: "Material selecto, simulacros avanzados y asesoría personalizada.",
  },
]

export function CyclesSection() {
  const [cycles, setCycles] = useState(initialCycles)
  const [open, setOpen] = useState<number | null>(null)

  // Cambia el featured dinámicamente
  const toggleFeatured = (idx: number) => {
    setCycles((prev) =>
      prev.map((cycle, i) =>
        i === idx ? { ...cycle, featured: !cycle.featured } : cycle
      )
    )
  }

  return (
    <section id="ciclos" className="py-20 bg-gradient-to-br from-background to-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Ciclos Académicos 2025
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Elige el ciclo que mejor se adapte a tu perfil y prepárate con los mejores recursos y acompañamiento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cycles.map((cycle, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 border-2 relative ${cycle.featured ? "border-primary ring-2 ring-primary/30" : "border-transparent"
                }`}
            >
              <button
                className={`absolute top-4 left-4 z-10 rounded-full p-1.5 bg-white shadow hover:bg-primary/10 transition`}
                onClick={() => toggleFeatured(index)}
                aria-label={cycle.featured ? "Quitar destacado" : "Marcar como destacado"}
                type="button"
              >
                <Star className={`w-5 h-5 ${cycle.featured ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              </button>
              <div className="relative overflow-hidden rounded-t-xl">
                <img
                  src={cycle.image || "/placeholder.svg"}
                  alt={cycle.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge
                  variant={
                    cycle.status === "Inscripciones Abiertas"
                      ? "default"
                      : cycle.status === "Últimas Vacantes"
                        ? "destructive"
                        : "secondary"
                  }
                  className="absolute top-4 right-4"
                >
                  {cycle.status}
                </Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-xl text-balance">{cycle.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{cycle.description}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" /> {cycle.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-primary" /> {cycle.schedule}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-primary" /> {cycle.capacity}
                  </span>
                </div>
                <Button
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  variant={cycle.featured ? "default" : "outline"}
                  onClick={() => setOpen(index)}
                >
                  Ver Más Información
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modal limpio y moderno */}
        {open !== null && (() => {
          const cycle = cycles[open]
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in">
                <button
                  className="cursor-pointer absolute top-4 right-4 text-muted-foreground hover:text-primary transition"
                  onClick={() => setOpen(null)}
                  aria-label="Cerrar"
                >
                  <X className="w-6 h-6" />
                </button>
                <img
                  src={cycle.image}
                  alt={cycle.title}
                  className="w-full h-52 object-cover rounded-xl mb-4"
                />
                <h3 className="text-2xl font-bold mb-2">{cycle.title}</h3>
                <Badge
                  variant={
                    cycle.status === "Inscripciones Abiertas"
                      ? "default"
                      : cycle.status === "Últimas Vacantes"
                        ? "destructive"
                        : "secondary"
                  }
                  className="mb-4"
                >
                  {cycle.status}
                </Badge>
                <p className="mb-4 text-muted-foreground">{cycle.details}</p>
                <div className="flex flex-wrap gap-4 text-sm mb-6">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" /> {cycle.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-primary" /> {cycle.schedule}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-primary" /> {cycle.capacity}
                  </span>
                </div>
                <Button className="w-full bg-primary text-white font-bold hover:bg-primary/90"
                  onClick={() => { document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); setOpen(null) }}
                >
                  Inscribirme
                </Button>
              </div>
            </div>
          )
        })()}
      </div>
    </section>
  )
}