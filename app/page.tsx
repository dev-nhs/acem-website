"use client"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { CyclesSection } from "@/components/cycles-section"
import { ProgramsSection } from "@/components/programs-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { TeachersSection } from "@/components/teachers-section"
import { UsSection } from "@/components/us-section"
import FloatingButtons from "@/components/Butons"
import { ParticlesBg } from "@/components/ui/lazy-components"
import ModalCarousel from "@/components/ModalCarousel"
import { useState, useEffect, Suspense } from "react"

import { TikTokGrid } from "@/components/TikTokGrid"

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Detectar si es mobile
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Mostrar modal inmediatamente después de que cargue el cliente
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 500); // Solo medio segundo de espera
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <>
      {/* Elementos críticos primero - Above the fold */}
      <main className="min-h-screen">
        <Header />
        <HeroSection />
        
        {/* Sección crítica siguiente */}
        <UsSection /> 
        <StatsSection />
        
        {/* Secciones principales - carga inmediata para navegación */}
        <CyclesSection />
        <ProgramsSection />
        <TikTokGrid />
        <TeachersSection />
        
        {/* CTA Section - navegación crítica */}
        <CTASection />
        
        <Footer />
        <FloatingButtons />
      </main>
      
        {/* Elementos decorativos - cargar después solo en desktop */}
        {isClient && !isMobile && (
          <Suspense fallback={null}>
            <ParticlesBg />
          </Suspense>
        )}      {/* Modal - cargar inmediatamente sin lazy loading */}
      {isClient && showModal && (
        <ModalCarousel open={showModal} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}
