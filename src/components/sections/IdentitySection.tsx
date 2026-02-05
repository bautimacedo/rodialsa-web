import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { History, Zap, ShieldCheck, Briefcase, CheckCircle, Eye } from "lucide-react";

const identityCards = [
  {
    icon: History,
    stat: "+40",
    statLabel: "Años",
    title: "Quiénes Somos",
    description:
      "Líderes en el mercado patagónico con presencia histórica en la Cuenca Neuquina y la formación Vaca Muerta.",
    clients: null,
  },
  {
    icon: Zap,
    stat: "Ingeniería",
    statLabel: "Propia",
    title: "Qué Hacemos",
    description:
      "Especialistas en servicios de desparafinación y fabricación de equipos especiales con desarrollo de ingeniería local.",
    clients: null,
  },
  {
    icon: Briefcase,
    stat: "15+",
    statLabel: "Clientes Corporativos",
    title: "Nuestro Impacto",
    description:
      "Incluyendo YPF, PAE, Pluspetrol, Chevron, entre otras.",
    clients: null,
  },
];

const missionVision = [
  {
    icon: CheckCircle,
    title: "Misión",
    description:
      "Política de mejora continua y eficiencia para ofrecer servicios de vanguardia.",
  },
  {
    icon: Eye,
    title: "Visión",
    description:
      "Ser el socio estratégico líder en desparafinación y desarrollo de equipos para los desafíos reales de Vaca Muerta.",
  },
];

export const IdentitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="identidad" className="section-padding bg-white py-12 lg:py-16">
      <div className="industrial-container">
        {/* Título */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="heading-section text-slate-900 mb-2">
            Nuestra <span className="text-[#6CA6E6]">Identidad</span>:{" "}
            <span className="text-slate-700">Trayectoria y <span className="text-[#6CA6E6]">Resultados</span></span>
          </h2>
        </motion.div>

        {/* Grid Superior - 3 Columnas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6">
          {identityCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] p-6 lg:p-8 h-full flex flex-col"
            >
              <div className="relative z-10 flex flex-col flex-1">
                {/* Icono y Estadística - Alineados a la izquierda */}
                <div className="flex items-start gap-4 mb-4">
                  {/* Icono simple */}
                  <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#6CA6E6]/10 border border-[#E5E5E5]">
                    <card.icon className="w-6 h-6 text-[#6CA6E6]" />
                  </div>

                  {/* Estadística destacada - Tamaño reducido */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className={`text-2xl lg:text-3xl font-bold leading-none font-mono tracking-tight ${
                          card.stat === "+40" || card.stat === "15+" || card.stat === "Ingeniería"
                            ? "text-[#6CA6E6]"
                            : "text-slate-900"
                        }`}>
                          {card.stat}
                        </span>
                        {card.statLabel && (
                          <span className={`text-base lg:text-lg font-semibold ${
                            card.statLabel === "Propia"
                              ? "text-slate-900"
                              : "text-slate-900"
                          }`}>
                            {card.statLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Título Secundario - Debajo del número */}
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {card.title}
                </h3>

                {/* Descripción - Cuerpo de texto */}
                <p className="text-sm text-slate-900 leading-relaxed flex-grow">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bloque Inferior - Misión y Visión */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {missionVision.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="relative overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] p-5 lg:p-6"
            >
              <div className="relative z-10 flex items-start gap-4">
                {/* Icono pequeño */}
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#6CA6E6]/10 border border-[#E5E5E5]">
                    <item.icon className="w-5 h-5 text-[#6CA6E6]" />
                  </div>
                </div>

                {/* Contenido */}
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-900 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

