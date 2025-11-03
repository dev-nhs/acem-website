 'use client';

import React, { useState, useEffect } from 'react';
import tiktokVideosData from '@/data/tiktokVideos.json'
import { Play, ChevronDown } from 'lucide-react';

// Declarar el tipo para window.tiktok
declare global {
  interface Window {
    tiktok?: {
      load: () => void;
    };
  }
}

export function TikTokGrid() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [loadedVideos, setLoadedVideos] = useState<Set<string>>(new Set())
  // Load videos list from JSON
  const tiktokVideos = tiktokVideosData as Array<{
    id: string
    tiktokUrl: string
    embedId: string
    title: string
    description: string
  }>

  // 🧩 Función para recargar el script de TikTok
  const reloadTikTokScript = () => {
    const oldScript = document.querySelector('script[src="https://www.tiktok.com/embed.js"]');
    if (oldScript) oldScript.remove();

    const newScript = document.createElement('script');
    newScript.src = 'https://www.tiktok.com/embed.js';
    newScript.async = true;
    document.body.appendChild(newScript);
  };

  // Cargar el script de TikTok la primera vez
  useEffect(() => {
    setIsClient(true);
    reloadTikTokScript();
  }, []);

  // Cuando se expande o colapsa, volver a renderizar los embeds
  useEffect(() => {
    if (!isClient) return;
    // Pequeño retraso para asegurar que los nuevos blockquotes ya están en el DOM
    const timeout = setTimeout(() => {
      // reload script to ensure renderer is available — keep as fallback
      reloadTikTokScript();
    }, 300);
    return () => clearTimeout(timeout);
  }, [isExpanded, isClient]);

  // helper: try to render tiktok embeds using common globals
  const renderTikTokEmbeds = () => {
    try {
      if ((window as any).tiktok?.load) {
        (window as any).tiktok.load()
        return
      }
      if ((window as any).tiktokEmbed?.lib?.render) {
        (window as any).tiktokEmbed.lib.render()
        return
      }
    } catch (e) {
      // ignore
    }
  }

  // When a video is marked loaded, ask the renderer to process embeds
  useEffect(() => {
    if (!isClient) return
    if (loadedVideos.size === 0) return
    const t = window.setTimeout(() => renderTikTokEmbeds(), 120)
    return () => clearTimeout(t)
  }, [loadedVideos, isClient])

  // Mostrar solo 2 videos inicialmente
  const videosToShow = isExpanded ? tiktokVideos : tiktokVideos.slice(0, 3);

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600 text-xl">Cargando...</div>
      </div>
    );
  }

  return (
    <div id='tiktokgrid' className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Videos Destacados
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Descubre las experiencias reales de nuestros estudiantes a través de estos videos testimoniales. 
            Conoce de primera mano por qué ACEM es tu mejor opción para el ingreso universitario.
          </p>
        </div>

        {/* Grid de Videos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {videosToShow.map((video, index) => (
            <div
              key={video.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform transition duration-500 ease-out overflow-hidden"
            >
              {/* Card Header */}
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/50 to-transparent p-4 z-10">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                    <Play size={20} className="text-white fill-white" />
                  </div>
                  <div className="text-white">
                    <p className="font-semibold text-xl">{video.title}</p>
                      <p className="text-xs opacity-80">{video.description}</p>
                  </div>
                </div>
              </div>

              {/* TikTok Embed */}
              <div className="relative">
                <blockquote
                    className="tiktok-embed" 
                    cite={video.tiktokUrl}
                    data-video-id={video.embedId}
                    data-autoplay="false"
                  style={{ maxWidth: '100%', minWidth: '100%' }}
                >
                  <section></section>
                </blockquote>
              </div>

              {/* Overlay efecto hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-200/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Botón Ver Más */}
        {!isExpanded && tiktokVideos.length > 2 && (
          <div className="flex justify-center">
            <button
              onClick={() => {
                setIsExpanded(true);
                // recargar script después de expandir
                setTimeout(() => reloadTikTokScript(), 300);
              }}
              className="group relative cursor-pointer px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3"
            >
              <span className="text-lg">Ver Más Videos</span>
              <ChevronDown size={24} className="group-hover:animate-bounce" />
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                +{tiktokVideos.length - 3}
              </span>
            </button>
          </div>
        )}

        {/* Botón Ver Menos */}
        {isExpanded && (
          <div className="flex justify-center">
            <button
              onClick={() => {
                setIsExpanded(false);
                setTimeout(() => reloadTikTokScript(), 300);
              }}
              className="px-8 py-4 bg-gray-800 cursor-pointer text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3"
            >
              <span className="text-lg cursor-pointer">Ver Menos</span>
              <ChevronDown size={24} className="rotate-180" />
            </button>
          </div>
        )}

        {/* Footer info */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Síguenos en TikTok para más contenido
          </p>
          <a
            href="https://www.tiktok.com/@academia.acem"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-purple-600 hover:text-pink-600 font-semibold transition-colors"
          >
            @academia.acem
          </a>
        </div>
      </div>
    </div>
  );
}
