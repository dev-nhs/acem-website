"use client";
import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";

const desktopImages = [
  "/images/carousel/ciclo_anual.webp",
  "/images/carousel/ciclo_sem_extra.webp",
  "/images/carousel/ciclo_repaso.webp"
];

const mobileImages = [
  "/images/carousel/Ciclo_Anual_C.webp",
  "/images/carousel/Ciclo_Repaso_C.webp",
  "/images/carousel/Ciclo_Verano_C.webp",
];

// Hook optimizado: detecta tamaño solo en cliente y evita parpadeo inicial
function useIsMobileSSR() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  return isMobile;
}


export default function ModalCarousel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const isMobile = useIsMobileSSR();
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Reinicia el índice si cambia el set de imágenes
  useEffect(() => {
    setCurrent(0);
  }, [isMobile]);

  const images = isMobile ? mobileImages : desktopImages;

  // autoplay
  useEffect(() => {
    if (!open) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 4000); // Más lento el autoplay
    return () => clearInterval(interval);
  }, [images, open]);

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    
    if (open) {
      document.addEventListener('keydown', handleEscape);
      // Prevenir scroll del body cuando el modal está abierto
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current !== null &&
      touchEndX.current !== null
    ) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 50) {
        // Swipe left (next)
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      } else if (distance < -50) {
        // Swipe right (prev)
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!open || isMobile === null) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-[90%] md:w-[70%] max-w-4xl max-h-[80vh] bg-white rounded-xl shadow-xl overflow-hidden flex items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <button
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full transition-all shadow-lg z-10"
          type="button"
          aria-label="Cerrar carrusel"
        >
          <X className="w-6 h-6" />
        </button>

        <img
          src={images[current]}
          alt={`Promoción ${current + 1}`}
          className="w-full h-full object-contain"
          loading="lazy"
        />

        {/* Rayitas solo en escritorio */}
        {!isMobile && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrent(idx)}
                className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 focus:outline focus:outline-2 focus:outline-primary ${
                  current === idx ? "bg-primary w-10" : "bg-primary/30 w-5"
                }`}
                aria-label={`Ir a la imagen ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}