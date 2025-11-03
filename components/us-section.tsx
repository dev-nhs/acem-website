"use client"

import { GraduationCap, Eye, Target } from "lucide-react"

export function UsSection() {
  return (
    <section id="nosotros" className="py-24 bg-gradient-to-br from-background to-muted/40">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <GraduationCap className="h-5 w-5" />
              Desde 1961
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">¿Quiénes somos?</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            ACEM es la academia del Centro de Estudiantes de Medicina (CEM), fundada en 1961 por estudiantes con el objetivo de preparar a postulantes a Medicina. Con el tiempo, incorporaron docentes especialistas y ampliaron su enfoque para preparar a jóvenes que deseen postular a las distintas carreras que ofrece la UNMSM.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="relative bg-white/95 rounded-2xl shadow-xl p-10 flex flex-col items-center border-t-4 border-primary">
            <Eye className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-2 tracking-tight">Visión</h3>
            <p className="text-base text-muted-foreground text-center">
              Ser una institución líder en la preparación preuniversitaria orientada a lograr el éxito personal, vocacional y académico de nuestros estudiantes que postulan a la UNMSM, Decana de América.
            </p>
          </div>
          <div className="relative bg-white/95 rounded-2xl shadow-xl p-10 flex flex-col items-center border-t-4 border-secondary">
            <Target className="h-8 w-8 text-secondary mb-4" />
            <h3 className="text-2xl font-bold text-secondary mb-2 tracking-tight">Misión</h3>
            <p className="text-base text-muted-foreground text-center">
              Brindar un servicio educativo de calidad para estudiantes preuniversitarios y hacer de esa preparación una experiencia significativa que repotencie las competencias de nuestros estudiantes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}