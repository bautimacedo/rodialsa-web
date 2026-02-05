import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { RodialLogo } from "@/assets/logos/RodialLogo";

const footerLinks = {
  servicios: [
    { name: "Desparafinación Hot Oil", href: "#servicios" },
    { name: "Fabricación de Equipos", href: "#servicios" },
    { name: "Mantenimiento Industrial", href: "#servicios" },
  ],
  empresa: [
    { name: "Sobre Nosotros", href: "#nosotros" },
    { name: "Nuestra Flota", href: "#flota" },
    { name: "Contacto", href: "#contacto" },
    { name: "Trabaje con Nosotros", href: "#contacto" },
  ],
};

const socialLinks: { name: string; icon: React.ComponentType<{ className?: string }>; href: string }[] = [];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-petroleum pt-16 pb-8">
      <div className="industrial-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#hero" className="flex items-center gap-3 mb-4">
              <RodialLogo variant="icon" className="h-10 w-auto" />
              <span className="text-xl font-bold text-primary-foreground">
                RODIAL S.A.
              </span>
            </a>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Más de 40 años liderando servicios de desparafinación y fabricación de
              equipos especiales para la industria petrolera en la Cuenca Neuquina.
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/70 hover:bg-[#6CA6E6] hover:text-primary-foreground transition-all duration-300"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-primary-foreground font-semibold mb-4">Servicios</h4>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/70 hover:text-[#6CA6E6] text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-primary-foreground font-semibold mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/70 hover:text-[#6CA6E6] text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary-foreground font-semibold mb-4">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#6CA6E6] flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  José Franzo 715, Lote V1<br />
                  CP 8309 Parque Industrial Centenario, Neuquén
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#6CA6E6] flex-shrink-0" />
                <a
                  href="tel:+542994879373"
                  className="text-primary-foreground/70 hover:text-[#6CA6E6] text-sm transition-colors"
                >
                  +54 299 487 9373
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#6CA6E6] flex-shrink-0" />
                <a
                  href="mailto:administracion@rodialsa.com"
                  className="text-primary-foreground/70 hover:text-[#6CA6E6] text-sm transition-colors"
                >
                  administracion@rodialsa.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Rodial S.A. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground/80 text-sm transition-colors"
            >
              Política de Privacidad
            </a>
            <a
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground/80 text-sm transition-colors"
            >
              Términos de Uso
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-[#6CA6E6]/20 flex items-center justify-center text-[#6CA6E6] hover:bg-[#6CA6E6] hover:text-primary-foreground transition-all duration-300"
            aria-label="Volver arriba"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
};