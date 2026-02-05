import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import industrialFacility from "@/assets/industrial-facility.jpg";

export const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with premium overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url(${industrialFacility})`,
          }}
        />
        {/* Premium gradient overlay - de abajo hacia arriba para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/95 to-slate-900/80" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#6CA6E6]/20 via-transparent to-transparent" />
      </div>

      {/* Decorative blur elements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#6CA6E6]/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-[#6CA6E6]/5 rounded-full blur-[150px]" />

      {/* Content */}
      <div className="relative z-10 industrial-container text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 mb-10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6CA6E6] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#6CA6E6]" />
            </span>
            <span className="text-sm font-medium text-white/90 tracking-wide">
              +40 años en Neuquén – Centenario
            </span>
          </motion.div>

          {/* Main heading - tipografía impactante (H1 con keyword Hot Oil para SEO) */}
          <h1 className="heading-display text-white mb-8">
            Potencia y Precisión en{" "}
            <span className="relative">
              <span className="text-[#6CA6E6]">Servicios Hot Oil y Desparafinación</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#6CA6E6]/0 via-[#6CA6E6] to-[#6CA6E6]/0 rounded-full"
              />
            </span>
          </h1>

          {/* Subheading - mejor legibilidad */}
          <p className="text-xl md:text-2xl lg:text-[1.65rem] text-white/75 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Líderes en servicio de desparafinación y fabricación de equipos
            especiales para la industria del petróleo y gas en Argentina.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <Button
              variant="hero"
              size="xl"
              onClick={() => scrollToSection("#servicios")}
              className="group min-w-[220px] shadow-[0_8px_32px_-8px_rgba(108,166,230,0.5)] hover:shadow-[0_12px_40px_-8px_rgba(108,166,230,0.6)]"
            >
              Nuestros Servicios
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button
              variant="heroOutline"
              size="xl"
              onClick={() => scrollToSection("#contacto")}
              className="min-w-[220px] backdrop-blur-sm"
            >
              Solicitar Cotización
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
