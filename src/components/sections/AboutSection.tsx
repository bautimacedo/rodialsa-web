import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { History, Zap, CheckCircle, Eye } from "lucide-react";

const aboutBlocks = [
  {
    icon: History,
    title: "Quiénes Somos",
    description:
      "Presencia con más de 40 años en la industria petrolera, posicionándonos como lideres en el mercado patagónico. Particularmente en la cuenca Neuquina formación de Vaca Muerta.",
    isHighlighted: false,
  },
  {
    icon: Zap,
    title: "Qué Hacemos",
    description:
      "Nos especializamos en brindar servicios de desparafinación, así como en la fabricación de equipos especiales - con diseño propio - y desarrollo de ingeniería.",
    isHighlighted: true,
  },
  {
    icon: CheckCircle,
    title: "Nuestra Misión",
    description:
      "Nos basamos en una política de mejora continua, con eficiencia y compromiso, para ofrecer al mercado servicios de vanguardia que la industria demanda.",
    isHighlighted: false,
  },
  {
    icon: Eye,
    title: "Nuestra Visión",
    description:
      "Ser el socio estratégico líder en soluciones de desparafinación en la región, reconocidos por nuestra capacidad técnica y el desarrollo de equipos especiales diseñados para la realidad operativa de Vaca Muerta.",
    isHighlighted: false,
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="section-padding bg-petroleum">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#6CA6E6] font-semibold text-sm uppercase tracking-wider mb-4">
            Sobre Nosotros
          </span>
          <h2 className="heading-section text-primary-foreground mb-4">
            Rodial S.A.{" "}
            <span className="text-white">Líderes en la Industria Petrolera</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {aboutBlocks.map((block, index) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                relative overflow-hidden rounded-xl border
                ${block.isHighlighted
                  ? "md:col-span-2 bg-gradient-to-br from-[#6CA6E6]/20 to-[#6CA6E6]/5 border-[#6CA6E6]/30"
                  : "bg-petroleum-light/30 border-primary-foreground/10"
                }
                p-6 lg:p-8
                group hover:border-[#6CA6E6]/50 transition-all duration-300
              `}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#6CA6E6]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div
                  className={`
                    inline-flex items-center justify-center rounded-xl mb-4
                    ${block.isHighlighted
                      ? "w-16 h-16 bg-[#6CA6E6] text-primary-foreground"
                      : "w-14 h-14 bg-[#6CA6E6]/20 text-[#6CA6E6]"
                    }
                    group-hover:bg-[#6CA6E6] group-hover:text-primary-foreground
                    transition-all duration-300
                  `}
                >
                  <block.icon
                    className={block.isHighlighted ? "w-8 h-8" : "w-7 h-7"}
                  />
                </div>

                <h3
                  className={`
                    font-bold text-primary-foreground mb-4 leading-tight
                    ${block.isHighlighted ? "text-2xl" : "text-xl"}
                  `}
                >
                  {block.title}
                </h3>

                <p
                  className={`
                    text-primary-foreground/90 leading-relaxed
                    ${block.isHighlighted ? "text-base" : "text-sm"}
                  `}
                >
                  {block.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};