import React from "react";

const FloatingButtons: React.FC = () => {
  return (
<div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      {/* Pulsing green shadow keyframes */}
 <style>{`
        @keyframes pulseGreen {
          0% {
            transform: scale(1);
            box-shadow:
              0 0 0 0 rgba(37,211,102,0.95),
              0 0 12px 6px rgba(37,211,102,0.20),
              0 6px 20px -6px rgba(0,0,0,0.35);
            filter: drop-shadow(0 6px 18px rgba(37,211,102,0.18));
          }
          50% {
            transform: scale(1.08);
            box-shadow:
              0 0 40px 18px rgba(37,211,102,0.60),
              0 0 80px 36px rgba(37,211,102,0.15),
              0 10px 30px -8px rgba(0,0,0,0.45);
            filter: drop-shadow(0 10px 28px rgba(37,211,102,0.25));
          }
          100% {
            transform: scale(1);
            box-shadow:
              0 0 0 0 rgba(37,211,102,0.95),
              0 0 12px 6px rgba(37,211,102,0.20),
              0 6px 20px -6px rgba(0,0,0,0.35);
            filter: drop-shadow(0 6px 18px rgba(37,211,102,0.18));
          }
        }

        .whatsapp-btn {
          will-change: transform, box-shadow, filter;
          transition: transform 160ms ease;
        }
        .whatsapp-btn:active {
          transform: scale(0.98);
        }
      `}</style>
      {/* Botón de WhatsApp */}
      <a
        href="https://wa.me/51955198789?text=Hola%20quiero%20inscribirme%20a%20ACEM"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25d366] rounded-full w-14 h-14 flex items-center justify-center shadow-lg relative whatsapp-btn"
        aria-label="WhatsApp"
        style={{ animation: "pulseGreen 1.8s ease-in-out infinite" }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 3C9.373 3 4 8.373 4 15c0 2.647.86 5.097 2.33 7.09L4 29l7.18-2.31A12.93 12.93 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.98 0-3.84-.58-5.4-1.58l-.38-.24-4.6 1.48 1.5-4.48-.25-.39A9.96 9.96 0 016 15c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.27-7.58c-.29-.15-1.7-.84-1.96-.94-.26-.1-.45-.15-.64.15-.19.29-.74.94-.91 1.13-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.43-.86-.77-1.44-1.72-1.61-2-.17-.29-.02-.44.13-.59.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49-.17-.01-.36-.01-.56-.01-.19 0-.5.07-.76.36-.26.29-1 1-.97 2.43.03 1.43 1.03 2.81 1.18 3 .15.19 2.03 3.1 4.93 4.23.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.7-.7 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.34z" />
        </svg>
      </a>

      {/* Botón de volver arriba */}
      <button
        onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}
        className="bg-black rounded-full w-14 h-14 flex items-center justify-center shadow-lg border-none cursor-pointer"
        aria-label="Volver arriba"
        title="Volver arriba"
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 17 12 11 18 17" />
          <polyline points="6 11 12 5 18 11" />
        </svg>
      </button>
    </div>
  );
};

export default FloatingButtons;