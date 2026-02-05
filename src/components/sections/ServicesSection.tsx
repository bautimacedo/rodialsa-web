import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Wind, ShieldCheck, ArrowRightLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Flame,
    title: "Desparafinación (Hot Oil / Hot Water)",
    description:
      "Servicios preventivos y correctivos de desobstrucción por acumulación de parafinas en tubing, casing, cañerías de conducción y oleoductos.",
    features: [
      "Realizado con unidades especializadas de Hot Oil y Hot Water",
    ],
  },
  {
    icon: Wind,
    title: "Disolución de Hidratos",
    description:
      "Aplicación de vapor térmico para disolver la formación de hidratos en instalaciones de superficie y realizar limpieza técnica de componentes.",
    features: [
      "Unidades de Vapor de alta eficiencia",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Pruebas Hidráulicas",
    description:
      "Verificación integral de hermeticidad y resistencia en instalaciones de superficie y pozos para asegurar la integridad operativa.",
    features: [],
  },
  {
    icon: ArrowRightLeft,
    title: "Barrido de Líneas",
    description:
      "Inyección de fluidos a alta presión para limpieza y mantenimiento de líneas de flujo.",
    features: [
      "Operaciones de hasta 100 kg de presión",
      "Caudales de hasta 25 m³/h",
    ],
  },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const element = document.querySelector("#contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servicios" className="section-padding bg-background">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label mb-6">
            Nuestros Servicios
          </span>
          <h2 className="heading-section text-foreground mb-6">
            Soluciones Integrales para la{" "}
            <span className="text-[#6CA6E6]">Industria Petrolera</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="card-industrial group relative overflow-hidden flex flex-col h-full"
            >
              {/* Decorative gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6CA6E6]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#6CA6E6]/10 to-transparent rounded-bl-[80px] opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon with premium styling */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6CA6E6] to-[#6CA6E6]/80 text-white mb-5 shadow-lg shadow-[#6CA6E6]/20 group-hover:shadow-[#6CA6E6]/40 group-hover:scale-105 transition-all duration-500 flex-shrink-0">
                  <service.icon className="w-7 h-7" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-4 flex-shrink-0 leading-snug">
                  {service.title}
                </h3>

                {service.description && (
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                )}

                {service.features.length > 0 && (
                  <ul className="space-y-2.5 mb-5 flex-shrink-0">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CA6E6] mt-1.5 flex-shrink-0 ring-4 ring-[#6CA6E6]/10" />
                        <span className="text-muted-foreground leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="group/btn p-0 h-auto text-[#6CA6E6] hover:text-[#6CA6E6] hover:bg-transparent text-sm font-semibold"
                    onClick={scrollToContact}
                  >
                    Solicitar información
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
