import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import type React from "react"
import { Suspense } from "react"
import { ResourcePreloader } from "@/components/ui/resource-preloader"
import { StructuredData } from "@/components/ui/structured-data"

export const metadata: Metadata = {
  title: "ACEM - Academia del Centro de Estudiantes de Medicina",
  description:
    "Academia preuniversitaria con más de 60 años de experiencia preparando estudiantes para UNMSM. Especialistas en Medicina Humana y todas las carreras universitarias.",
  keywords: "academia preuniversitaria, UNMSM, medicina humana, preparación universitaria, San Marcos, academia Lima, ingreso universidad, pre san marcos, academia ACEM, estudiantes medicina Peru",
  authors: [{ name: "ACEM" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "ACEM - Academia del Centro de Estudiantes de Medicina",
    description: "Academia preuniversitaria con más de 60 años de experiencia preparando estudiantes para UNMSM.",
    type: "website",
    locale: "es_PE",
    url: "https://acem.edu.pe",
    siteName: "ACEM",
  },
  twitter: {
    card: "summary_large_image",
    title: "ACEM - Academia del Centro de Estudiantes de Medicina",
    description: "Academia preuniversitaria con más de 60 años de experiencia preparando estudiantes para UNMSM.",
  },
  verification: {
    google: "your-google-verification-code", // Obtener de Google Search Console
  },
  alternates: {
    canonical: "https://acem.edu.pe",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" dir="ltr">
      <head>
        {/* Preconnections críticas */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//docs.google.com" />
        <link rel="dns-prefetch" href="//acem.cubicol.pe" />
        
        {/* Preload recursos críticos - solo los que se usan inmediatamente */}
        <link rel="preload" href="/logo-acem.png" as="image" type="image/png" />
        
        {/* Preload fuente BR Hendrix Regular inmediatamente */}
        <link rel="preload" href="/fonts/BRHendrix-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#be185d" />
        <meta name="format-detection" content="telephone=no" />
        
        {/* Resource hints for better mobile performance */}
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={`${GeistMono.variable} antialiased`} style={{fontFamily: "'BR Hendrix', system-ui, sans-serif"}}>

          <StructuredData />
          <ResourcePreloader />
          <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center min-h-screen bg-background text-primary animate-pulse">
              <svg 
                className="w-12 h-12 mb-4 text-primary" 
                fill="none" 
                viewBox="0 0 24 24"
                role="img"
                aria-label="Cargando"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              <span className="text-lg font-semibold">Cargando ACEM...</span>
            </div>
          }
        >
          {children}
          </Suspense>

      </body>
    </html>
  )
}
