"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"
import { useRef, useState, useEffect } from "react"
import carreras from "@/data/carreras.json"
import { Turnstile } from "@marsidev/react-turnstile"

export function CTASection() {
 const formRef = useRef<HTMLFormElement>(null)
 const [turnstileToken, setTurnstileToken] = useState<string>("")
 // Toast state: used to show success / error messages under the Turnstile
 const [toast, setToast] = useState<{ visible: boolean; message: string; type: "success" | "error" }>({
   visible: false,
   message: "",
   type: "success",
 })
 const timeoutRef = useRef<number | null>(null)

 const showToast = (message: string, type: "success" | "error" = "success", duration = 4000) => {
   setToast({ visible: true, message, type })
   if (timeoutRef.current) {
     window.clearTimeout(timeoutRef.current)
   }
   timeoutRef.current = window.setTimeout(() => {
     setToast((s) => ({ ...s, visible: false }))
     timeoutRef.current = null
   }, duration)
}

 useEffect(() => {
   return () => {
     if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
   }
 }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = (formRef.current ?? e.currentTarget) as HTMLFormElement
    const nombres = form.nombres.value.trim()
    const apellidos = form.apellidos.value.trim()
    const email = form.email.value.trim()
    const celular = form.celular.value.trim()
    const carrera = form.carrera.value
    const honeypot = form._honey?.value
    // Validación Honeypot - Si está lleno, es un bot
    if (honeypot) {
      showToast("Se detectó actividad sospechosa.", "error")
      return
    }

    // Validación Turnstile - Verificar que el token esté presente
    if (!turnstileToken) {
      showToast("Por favor, completa la verificación de seguridad.", "error")
      return
    }

    // Validaciones básicas
    if (!nombres || !apellidos || !email || !celular || !carrera) {
      showToast("Por favor, completa todos los campos obligatorios.", "error")
      return
    }

    // Validar solo letras en nombres y apellidos
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombres)) {
      showToast("El nombre solo puede contener letras y espacios.", "error")
      return
    }
    
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(apellidos)) {
      showToast("Los apellidos solo pueden contener letras y espacios.", "error")
      return
    }

    // Validar celular: debe empezar con 9 y tener exactamente 9 dígitos
    if (!/^9\d{8}$/.test(celular)) {
      showToast("El número de celular debe empezar con 9 y tener exactamente 9 dígitos.", "error")
      return
    }

    // Detectar contenido sospechoso (URLs, símbolos extraños, etc.)
    const suspiciousPatterns = [
      /https?:\/\//i,  // URLs
      /\$\d+/,         // Cantidades de dinero
      /payment|transaction|click here|confirm/i,  // Palabras de phishing
      /[*]{3,}/,       // Múltiples asteriscos
      /[=]{3,}/        // Múltiples signos igual
    ]

    const allFields = `${nombres} ${apellidos} ${email} ${form.mensaje?.value || ''}`
    
    for (const pattern of suspiciousPatterns) {
      if (pattern.test(allFields)) {
        showToast("Se detectó contenido no permitido en el formulario.", "error")
        return
      }
    }

    // Si todo está bien, mostramos toast de éxito y enviamos el formulario programáticamente
    showToast("Solicitud enviada correctamente. Estamos en contacto.", "success", 2500)
    // Pequeña espera para que el usuario vea el toast
    setTimeout(() => {
      // Asegurarse de que el input oculto del token contiene el token actual
      const hidden = form.querySelector('input[name="cf-turnstile-response"]') as HTMLInputElement | null
      if (hidden) hidden.value = turnstileToken
      form.submit()
    }, 900)

  }


  return (
    <section id="contacto" className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
              ¿Listo para comenzar tu preparación?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Únete a la academia con más de 60 años de experiencia formando a los mejores profesionales del país. Tu
              futuro en San Marcos comienza hoy.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Teléfono</div>
                  <div
                    className="text-muted-foreground cursor-pointer hover:underline"
                    onClick={() => window.open("tel:+51955198789", "_blank")}
                    role="button"
                    tabIndex={0}
                  >
                    +51 955 198 789
                  </div>
                  <div
                    className="text-muted-foreground cursor-pointer hover:underline"
                    onClick={() => window.open("tel:+51955177934", "_blank")}
                    role="button"
                    tabIndex={0}
                  >
                    +51 955 177 934
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-muted-foreground">informes@acem.edu.pe</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Dirección</div>
                  <div
                    onClick={() => window.open("https://www.google.com/maps/search/?api=1&query=Academia+del+Centro+de+Estudiantes+de+Medicina", "_blank")}
                    className="text-muted-foreground hover:underline cursor-pointer"
                    rel="noopener noreferrer"
                  >
                    Jr. Cangallo 770 Lima, Perú
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button type="button" size="lg" className="bg-primary hover:bg-primary/90" onClick={() => window.open("https://wa.me/+51955198789?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20los%20programas%20de%20ACEM.", "_blank")}>
                Solicitar Información
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => window.open("https://wa.me/+51955198789?text=Hola%2C%20quiero%20recibir%20informaci%C3%B3n%20sobre%20los%20programas%20de%20ACEM.", "_blank")}>
                Agendar Visita
              </Button>
            </div>
          </div>

          <Card className="bg-card border-border shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-card-foreground mb-6">Solicita Información</h3>
              <form
                ref={formRef}
                className="space-y-4"
                action="https://formsubmit.co/445394a4a9dfc459262a4140e8da59dc"
                method="POST"
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_subject" value="Nuevo registro desde ACEM!" />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_next" value="https://acem.edu.pe/#contacto" />
                    {/* Honeypot field - hidden from users but visible to bots */}
                    <input 
                      type="text" 
                      name="_honey" 
                      style={{ display: 'none' }} 
                      tabIndex={-1} 
                      autoComplete="off"
                    />
                    <label className="block text-sm font-medium text-card-foreground mb-2">Nombres</label>
                    <input
                      type="text"
                      name="nombres"
                      required
                      maxLength={50}
                      pattern="[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+"
                      title="Solo se permiten letras y espacios"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Apellidos</label>
                    <input
                      type="text"
                      name="apellidos"
                      required
                      maxLength={50}
                      pattern="[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+"
                      title="Solo se permiten letras y espacios"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Tus apellidos"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Teléfono ( Whatsapp )</label>
                  <input
                    type="tel"
                    name="celular"
                    required
                    pattern="^9\d{8}$"
                    maxLength={9}
                    minLength={9}
                    title="Debe ser un número de 9 dígitos que empiece con 9"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="999 999 999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Carrera de Interés</label>
                  <select
                    name="carrera"
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Selecciona una carrera</option>
                    {carreras.map((carrera) => (
                      <option key={carrera} value={carrera.toLowerCase()}>
                        {carrera}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Mensaje (Opcional)</label>
                  <textarea
                    rows={3}
                    name="mensaje"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Cuéntanos sobre tus objetivos..."
                  />
                </div>

                {/* Cloudflare Turnstile */}
                <div className="flex justify-center">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onError={() => setTurnstileToken("")}
                    onExpire={() => setTurnstileToken("")}
                    options={{
                      theme: "light",
                      size: "normal",

                    }}
                  />
                </div>

                {/* Toast debajo del Turnstile */}
                <div className="flex justify-center mt-3">
                  <div aria-live="polite" className="w-full flex items-center justify-center pointer-events-none">
                    {toast.visible && (
                      <div
                        id="toast-simple"
                        role="status"
                        className={
                          `pointer-events-auto flex items-center max-w-md w-full p-3 space-x-3 text-sm rounded-lg shadow-sm ` +
                          (toast.type === "success"
                            ? "text-green-800 bg-green-50 divide-green-100"
                            : "text-red-800 bg-red-50 divide-red-100")
                        }
                      >
                        <svg
                          className={toast.type === "success" ? "w-5 h-5 text-green-600" : "w-5 h-5 text-red-600"}
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 18 18"
                        >
                          {toast.type === "success" ? (
                            <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M3.5 9.5l3 3 8-8" />
                          ) : (
                            <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l9 9M13.5 4.5l-9 9" />
                          )}
                        </svg>
                        <div className="flex-1 pl-1 text-sm font-normal">{toast.message}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Campo oculto para enviar el token */}
                <input type="hidden" name="cf-turnstile-response" value={turnstileToken} />

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Enviar Solicitud
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
