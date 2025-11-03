import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { FaFacebook, FaFacebookF, FaInstagram, FaInstagramSquare, FaTiktok, FaYoutube } from "react-icons/fa"

export function Footer() {
  const currentYear = new Date().getFullYear()

    // Función para scroll suave
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const section = document.querySelector(href);
      const header = document.querySelector("header");
      const headerHeight = header ? header.offsetHeight : 0;
      if (section) {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: sectionTop - headerHeight - 8,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <footer className="bg-black text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src='/logo-acem-white.png' alt="Logo Acem" style={{ height: '100px' }} />
            </div>
            <p className="text-background/80 mb-6 text-pretty max-w-md">
              Academia del Centro de Estudiantes de Medicina con más de 60 años de experiencia preparando a los mejores
              profesionales del país para UNMSM.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/ACEM.UNMSM" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors">
                <FaFacebookF className="h-5 w-5 text-blue-300 hover:text-white transition" />
              </a>
              <a href="https://www.instagram.com/academiaacem" className="text-background/60 hover:text-background transition-colors">
                <FaInstagram className="h-5 w-5 text-orange-300 hover:text-white transition" />
              </a>
              <a href="https://www.tiktok.com/@academia.acem" target="_blank" rel="noopener noreferrer">
                <FaTiktok className="h-5 w-5 text-purple-300 hover:text-white transition" />
              </a>
              <a href="https://www.youtube.com/@academiaacemcem-unmsm751" className="text-background/60 hover:text-background transition-colors">
                <FaYoutube className="h-5 w-5 text-red-300 hover:text-white transition" />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-semibold text-background mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
            <li>
              <a
                href="#inicio"
                className="text-background/80 hover:text-background transition-colors"
                onClick={e => handleSmoothScroll(e, "#inicio")}
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#ciclos"
                className="text-background/80 hover:text-background transition-colors"
                onClick={e => handleSmoothScroll(e, "#ciclos")}
              >
                Ciclos
              </a>
            </li>
            <li>
              <a
                href="#programas"
                className="text-background/80 hover:text-background transition-colors"
                onClick={e => handleSmoothScroll(e, "#programas")}
              >
                Programas
              </a>
            </li>
            <li>
              <a
                href="#tiktokgrid"
                className="text-background/80 hover:text-background transition-colors"
                onClick={e => handleSmoothScroll(e, "#tiktokgrid")}
              >
                Testimonios
              </a>
            </li>
            <li>
              <a
                href="#nosotros"
                className="text-background/80 hover:text-background transition-colors"
                onClick={e => handleSmoothScroll(e, "#nosotros")}
              >
                Nosotros
              </a>
            </li>
          </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold text-background mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-background/60" />
                <div
                  className="text-background/80 cursor-pointer hover:underline"
                  onClick={() => window.open("tel:+51955198789", "_blank")}
                  role="button"
                  tabIndex={0}
                >
                  +51 955 198 789
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-background/60" />
                <div
                  className="text-background/80 cursor-pointer hover:underline"
                  onClick={() => window.open("tel:+51955177934", "_blank")}
                  role="button"
                  tabIndex={0}
                >
                  +51 955 177 934
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-background/60" />
                <span className="text-background/80">informes@acem.edu.pe</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-background/60 mt-0.5" />
                <span className="text-background/80">Jr. Cangallo 770 Lima, Perú</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © {currentYear} ACEM - Academia del Centro de Estudiantes de Medicina. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                Términos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
