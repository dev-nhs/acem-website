"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("Inicio")

  const navigation = [
    { name: "Inicio", href: "#inicio" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Ciclos", href: "#ciclos" },
    { name: "Programas", href: "#programas" },
    { name: "Testimonios", href: "#tiktokgrid" },
    { name: "Contacto", href: "#contacto" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3
      let current = navigation[0].name
      let foundValidSection = false

      // Verificar solo las secciones que están en el menú de navegación
      for (const item of navigation) {
        const section = document.querySelector(item.href)
        if (section && section instanceof HTMLElement) {
          const sectionTop = section.offsetTop
          const sectionHeight = section.offsetHeight
          
          // Si estamos dentro de esta sección específica del menú
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = item.name
            foundValidSection = true
          }
        }
      }

      // Si no estamos en ninguna sección válida del menú, no marcar ninguna
      if (!foundValidSection) {
        setActiveSection("")
      } else {
        setActiveSection(current)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const section = document.querySelector(href)
      const header = document.querySelector("header")
      if (section) {
        const headerHeight = header ? header.offsetHeight : 0
        const sectionTop = section.getBoundingClientRect().top + window.scrollY
        window.scrollTo({
          top: sectionTop - headerHeight - 8,
          behavior: "smooth",
        })
      }
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" role="navigation" aria-label="Navegación principal">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <a 
              className="flex-shrink-0 flex items-center gap-2" 
              href="#inicio"
              aria-label="ACEM - Ir al inicio"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick("#inicio")
              }}
              style={{ outline: 'none' }}
              onFocus={(e) => e.target.blur()}
            >
              <img 
                src='/logo-acem.png' 
                alt="Logo ACEM - Academia del Centro de Estudiantes de Medicina" 
                height="50"
                style={{ height: '50px' }} 
              />
            </a>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4" role="menubar">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  role="menuitem"
                  className={`text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors outline-none ${activeSection === item.name ? "font-bold text-primary" : ""
                    }`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  onFocus={(e) => e.target.blur()}
                  aria-current={activeSection === item.name ? "page" : undefined}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                onClick={() =>
                  window.open(
                    "https://docs.google.com/forms/d/e/1FAIpQLSf4cjv6sLLya7a5eOJbYiy5IED7yD5izg56NROqigI7GA_0xg/viewform?usp=sf_link",
                    "_blank"
                  )
                }
                className="bg-primary hover:bg-primary/90 whitespace-nowrap min-h-[44px] min-w-[44px] outline-none"
                aria-label="Abrir formulario de matrícula 2025"
                onFocus={(e) => e.target.blur()}
              >
                Matrícula 2025
              </Button>
              <button
                onClick={() => window.open("https://acem.cubicol.pe/principal/login", "_blank")}
                className="transition-transform duration-200 outline-none p-1 min-h-[44px] min-w-[44px]"
                aria-label="Acceder a la plataforma Cubicol ACEM"
                style={{ background: "transparent", border: "none", maxWidth: "120px" }}
                type="button"
                onFocus={(e) => e.target.blur()}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  id="Capa_1"
                  data-name="Capa 1"
                  viewBox="0 0 109.81 36"
                  style={{ height: "40px", width: "100%", maxWidth: "110px", objectFit: "contain", cursor: "pointer" }}
                  aria-hidden="true"
                >
                  <defs>
                    <style>
                      {`.cls-1{fill:#c501cf;}.cls-2{fill:#00b0ff;}.cls-3{fill:#c61e80;}.cls-4{fill:#3b31ff;}.cls-5{fill:#000111;}`}
                    </style>
                  </defs>
                  <polygon className="cls-1" points="23.12 13.93 23.12 22.69 14.18 28.95 14.18 20.19 17.31 18 23.12 13.93" />
                  <polygon className="cls-2" points="23.12 13.3 23.12 13.93 17.31 18 14.18 15.81 11.05 18 5.24 13.93 5.24 13.3 14.18 7.04 23.12 13.3" />
                  <polygon className="cls-3" points="17.31 18 14.18 20.19 11.05 18 14.18 15.81 17.31 18" />
                  <polygon className="cls-4" points="14.18 20.19 14.18 28.95 5.24 22.69 5.24 13.93 11.05 18 14.18 20.19" />
                  <path className="cls-2" d="M14.18,34.36.83,25V11L14.18,1.64,27.54,11v3.72a.84.84,0,1,1-1.68,0V11.86L14.18,3.68,2.5,11.86V24.14l11.68,8.18L25.9,24.14V21.29a.84.84,0,1,1,1.68,0V25Z" />
                  <path className="cls-5" d="M14.18,6,4.41,12.85V23.13l9.3,6.52h0l.47.33L24,23.13V12.87Zm7.93,7.6L17.31,17l-3.13-2.19L11.05,17,6.26,13.64l7.92-5.55Zm-7.93,5.55L12.51,18l1.67-1.17L15.9,18Zm-8.1-3.63,7.26,5.09v6.72L6.08,22.24ZM15,27.33v-6.7l7.27-5.09v6.72Z" />
                  <path className="cls-3" d="M33,18.68A6.06,6.06,0,0,1,44.24,15.6l-2,1A4,4,0,0,0,39,14.76a3.81,3.81,0,0,0-3.84,3.78v.22a3.83,3.83,0,0,0,3.62,4H39a4,4,0,0,0,3.21-1.84l2,1A6.06,6.06,0,0,1,33,18.83Z" />
                  <path className="cls-3" d="M57.06,12.79V24.57H54.82V23.11a4.54,4.54,0,0,1-3.46,1.65,4.9,4.9,0,0,1-4.86-5v-7h2.29v6.72a3,3,0,0,0,6,0V12.79Z" />
                  <path className="cls-3" d="M74.78,8.81a1.27,1.27,0,1,1,1.27,1.27h0A1.27,1.27,0,0,1,74.78,8.81Zm.14,4h2.24V24.57H74.9Z" />
                  <path className="cls-3" d="M79.61,18.68A6.06,6.06,0,0,1,90.9,15.6l-2,1a4,4,0,0,0-3.2-1.84,3.81,3.81,0,0,0-3.84,3.78v.22a3.83,3.83,0,0,0,3.62,4h.22a4,4,0,0,0,3.2-2l2,1a6.06,6.06,0,0,1-11.29-3.09Z" />
                  <path className="cls-3" d="M92.31,18.68a6.08,6.08,0,1,1,6.08,6.08,6.08,6.08,0,0,1-6.08-6.08Zm10,0a3.84,3.84,0,1,0-3.84,3.84A3.83,3.83,0,0,0,102.31,18.68Z" />
                  <path className="cls-3" d="M66.3,12.6a6.12,6.12,0,0,0-4,1.49V7L60.08,8.53v16h2.23V23.28a6.08,6.08,0,1,0,4-10.68Zm-.07,10a3.83,3.83,0,0,1-3.84-3.82V18.6a3.84,3.84,0,1,1,7.68,0,3.8,3.8,0,0,1-3.57,4h-.27Z" />
                  <polygon className="cls-3" points="106.73 24.57 108.97 24.57 108.97 7.04 106.73 8.53 106.73 24.57" />
                </svg>
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="min-h-[44px] min-w-[44px]"
            >
              {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden" id="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border" role="menu">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  role="menuitem"
                  className={`text-foreground hover:text-primary block px-3 py-2 text-base font-medium min-h-[44px] flex items-center outline-none ${activeSection === item.name ? "font-bold text-primary" : ""
                    }`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  onFocus={(e) => e.target.blur()}
                  aria-current={activeSection === item.name ? "page" : undefined}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col items-center gap-2 pt-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf4cjv6sLLya7a5eOJbYiy5IED7yD5izg56NROqigI7GA_0xg/viewform?usp=sf_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded px-4 py-2 text-center font-bold transition-colors min-h-[44px] flex items-center justify-center outline-none"
                  aria-label="Abrir formulario de matrícula 2025"
                  onFocus={(e) => e.target.blur()}
                >
                  Matrícula 2025
                </a>
                <button
                  onClick={() => window.open("https://acem.cubicol.pe/principal/login", "_blank")}
                  className="transition-transform duration-200 outline-none p-1 min-h-[44px] min-w-[44px]"
                  aria-label="Acceder a la plataforma Cubicol ACEM"
                  style={{ background: "transparent", border: "none", cursor: "pointer" }}
                  type="button"
                  onFocus={(e) => e.target.blur()}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 109.81 36" 
                    style={{ height: "40px" }}
                    aria-hidden="true"
                  >
                    <defs>
                      <style>
                        {`.cls-1{fill:#c501cf;}.cls-2{fill:#00b0ff;}.cls-3{fill:#c61e80;}.cls-4{fill:#3b31ff;}.cls-5{fill:#000111;}`}
                      </style>
                    </defs>
                    <polygon className="cls-1" points="23.12 13.93 23.12 22.69 14.18 28.95 14.18 20.19 17.31 18 23.12 13.93" />
                    <polygon className="cls-2" points="23.12 13.3 23.12 13.93 17.31 18 14.18 15.81 11.05 18 5.24 13.93 5.24 13.3 14.18 7.04 23.12 13.3" />
                    <polygon className="cls-3" points="17.31 18 14.18 20.19 11.05 18 14.18 15.81 17.31 18" />
                    <polygon className="cls-4" points="14.18 20.19 14.18 28.95 5.24 22.69 5.24 13.93 11.05 18 14.18 20.19" />
                    <path className="cls-2" d="M14.18,34.36.83,25V11L14.18,1.64,27.54,11v3.72a.84.84,0,1,1-1.68,0V11.86L14.18,3.68,2.5,11.86V24.14l11.68,8.18L25.9,24.14V21.29a.84.84,0,1,1,1.68,0V25Z" />
                    <path className="cls-5" d="M14.18,6,4.41,12.85V23.13l9.3,6.52h0l.47.33L24,23.13V12.87Zm7.93,7.6L17.31,17l-3.13-2.19L11.05,17,6.26,13.64l7.92-5.55Zm-7.93,5.55L12.51,18l1.67-1.17L15.9,18Zm-8.1-3.63,7.26,5.09v6.72L6.08,22.24ZM15,27.33v-6.7l7.27-5.09v6.72Z" />
                    <path className="cls-3" d="M33,18.68A6.06,6.06,0,0,1,44.24,15.6l-2,1A4,4,0,0,0,39,14.76a3.81,3.81,0,0,0-3.84,3.78v.22a3.83,3.83,0,0,0,3.62,4H39a4,4,0,0,0,3.21-1.84l2,1A6.06,6.06,0,0,1,33,18.83Z" />
                    <path className="cls-3" d="M57.06,12.79V24.57H54.82V23.11a4.54,4.54,0,0,1-3.46,1.65,4.9,4.9,0,0,1-4.86-5v-7h2.29v6.72a3,3,0,0,0,6,0V12.79Z" />
                    <path className="cls-3" d="M74.78,8.81a1.27,1.27,0,1,1,1.27,1.27h0A1.27,1.27,0,0,1,74.78,8.81Zm.14,4h2.24V24.57H74.9Z" />
                    <path className="cls-3" d="M79.61,18.68A6.06,6.06,0,0,1,90.9,15.6l-2,1a4,4,0,0,0-3.2-1.84,3.81,3.81,0,0,0-3.84,3.78v.22a3.83,3.83,0,0,0,3.62,4h.22a4,4,0,0,0,3.2-2l2,1a6.06,6.06,0,0,1-11.29-3.09Z" />
                    <path className="cls-3" d="M92.31,18.68a6.08,6.08,0,1,1,6.08,6.08,6.08,6.08,0,0,1-6.08-6.08Zm10,0a3.84,3.84,0,1,0-3.84,3.84A3.83,3.83,0,0,0,102.31,18.68Z" />
                    <path className="cls-3" d="M66.3,12.6a6.12,6.12,0,0,0-4,1.49V7L60.08,8.53v16h2.23V23.28a6.08,6.08,0,1,0,4-10.68Zm-.07,10a3.83,3.83,0,0,1-3.84-3.82V18.6a3.84,3.84,0,1,1,7.68,0,3.8,3.8,0,0,1-3.57,4h-.27Z" />
                    <polygon className="cls-3" points="106.73 24.57 108.97 24.57 108.97 7.04 106.73 8.53 106.73 24.57" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}