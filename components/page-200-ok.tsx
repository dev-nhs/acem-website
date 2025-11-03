"use client"

import { CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function Page200Ok() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center bg-background px-4">
      <div className="bg-white/90 rounded-2xl shadow-lg p-10 flex flex-col items-center max-w-md w-full">
        <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
        <h1 className="text-2xl font-bold text-primary mb-2 text-center">¡Gracias por tu registro!</h1>
        <p className="text-muted-foreground text-center mb-6">
          Hemos recibido tu información correctamente.<br />
          Pronto nos pondremos en contacto contigo para brindarte más detalles.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-2 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}