"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Award, Zap, BookOpen, Users, Heart, DollarSign, ArrowRight, X } from "lucide-react"

const programs = [
  {
    icon: Award,
    title: "Programa de Becas ACEM",
    description: "Dirigido a los postulantes más destacados de la UNMSM con excelencia académica comprobada.",
    features: ["Beca completa", "Material incluido", "Tutoría personalizada"],
    status: "Convocatoria Abierta",
    color: "bg-primary/10 text-primary",
    details: "Este programa otorga becas completas a los mejores postulantes. Incluye acceso a todos los materiales, tutoría personalizada y seguimiento académico durante todo el ciclo.",
  },
  {
    icon: Zap,
    title: "Maratón las Fijas",
    description: "Programa intensivo para fortalecer conocimientos en temas clave del examen de admisión.",
    features: ["Temas selectos", "Simulacros", "Resolución de ejercicios"],
    status: "Inscripciones Abiertas",
    color: "bg-secondary/10 text-secondary",
    details: "La maratón cubre los temas más preguntados en los exámenes recientes. Incluye simulacros semanales y resolución de ejercicios en vivo.",
  },
  {
    icon: BookOpen,
    title: "Programa de Seminarios",
    description: "Seminarios especializados para reforzar áreas específicas del conocimiento.",
    features: ["Temas especializados", "Docentes expertos", "Certificación"],
    status: "Disponible",
    color: "bg-accent/10 text-accent",
    details: "Seminarios dictados por expertos en cada área. Al finalizar, recibirás una certificación de participación.",
  },
  {
    icon: Users,
    title: "Cursos Libres",
    description: "Dirigido a postulantes de Lima y provincias con experiencia previa en preparación.",
    features: ["Horarios flexibles", "Modalidad presencial/virtual", "Material actualizado"],
    status: "Inscripciones Abiertas",
    color: "bg-chart-3/20 text-green-600",
    details: "Elige los cursos que más te interesen y arma tu propio horario. Modalidad presencial o virtual según tu preferencia.",
  },
  {
    icon: Heart,
    title: "Orientación Psicológica",
    description: "Soporte psicológico especializado para estudiantes que necesiten acompañamiento emocional.",
    features: ["Consultas individuales", "Talleres grupales", "Manejo de estrés"],
    status: "Disponible",
    color: "bg-pink-100 text-pink-600",
    details: "Atención psicológica personalizada y talleres grupales para el manejo del estrés y la ansiedad durante la preparación.",
  },
  {
    icon: Users,
    title: "Tutoría Personalizada",
    description: "Sesiones con docentes especializados para reforzar áreas débiles y diseñar un plan de estudio personal.",
    features: ["Acompañamiento académico", "Plan de estudio personalizado", "Retroalimentación continua"],
    status: "Disponible",
    color: "bg-indigo-50 text-indigo-600",
    details: "Tutoría con seguimiento semanal, ejercicios personalizados y evaluación de progreso para maximizar tu rendimiento en el examen de admisión.",
  },
  /*   {
      icon: DollarSign,
      title: "Asistencia Económica",
      description: "Programa de apoyo económico para estudiantes destacados con limitaciones financieras.",
      features: ["Evaluación socioeconómica", "Descuentos especiales", "Facilidades de pago"],
      status: "Evaluación Continua",
      color: "bg-orange-100 text-orange-600",
      details: "Solicita apoyo económico presentando tu evaluación socioeconómica. Ofrecemos descuentos y facilidades de pago.",
    }, */
]

export function ProgramsSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="programas" className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">Programas Especializados</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Complementa tu preparación con nuestros programas especiales diseñados para potenciar tu rendimiento
            académico y bienestar integral.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${program.color}`}>
                    <program.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="outline">{program.status}</Badge>
                </div>
                <CardTitle className="text-xl text-balance">{program.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{program.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-foreground">Incluye:</h4>
                  <ul className="space-y-1">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  variant="outline"
                  onClick={() => setOpen(index)}
                >
                  Más Información
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modal limpio y moderno */}
        {open !== null && (() => {
          const Icon = programs[open].icon
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative animate-fade-in">
                <button
                  className="cursor-pointer absolute top-4 right-4 text-muted-foreground hover:text-primary transition"
                  onClick={() => setOpen(null)}
                  aria-label="Cerrar"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${programs[open].color}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{programs[open].title}</h3>
                    <Badge variant="outline">{programs[open].status}</Badge>
                  </div>
                </div>
                <p className="mb-4 text-muted-foreground">{programs[open].details}</p>
                <ul className="mb-6 space-y-2">
                  {programs[open].features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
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