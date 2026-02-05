import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Calendar, Wrench, Building2 } from "lucide-react";

const stats = [
  {
    icon: Calendar,
    value: 40,
    suffix: "+",
    label: "Años de Experiencia",
    description: "Trayectoria comprobada en la industria",
  },
  {
    icon: Wrench,
    value: 100,
    suffix: "%",
    label: "Fabricación Local",
    description: "Equipos diseñados y fabricados en Argentina",
  },
  {
    icon: Building2,
    value: 10,
    suffix: "+",
    label: "Clientes Corporativos",
    description: "Incluyendo YPF y operadores de escala",
  },
];

const CountUp = ({ end, suffix, isInView }: { end: number; suffix: string; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, isInView]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
};

export const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="estadisticas" className="section-padding bg-gradient-to-b from-secondary to-secondary/50">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="heading-section text-foreground mb-6">
            Confianza Construida con{" "}
            <span className="text-[#6CA6E6]">Resultados</span>
          </h2>
          <p className="text-industrial max-w-2xl mx-auto">
            Más de cuatro décadas ofreciendo soluciones integrales para la industria
            del petróleo y gas en Neuquén.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="card-industrial text-center group"
            >
              {/* Icon with premium styling */}
              <div className="inline-flex items-center justify-center w-18 h-18 rounded-2xl bg-[#6CA6E6]/10 text-[#6CA6E6] mb-8 group-hover:bg-[#6CA6E6] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#6CA6E6]/30 transition-all duration-500">
                <stat.icon className="w-9 h-9" strokeWidth={1.5} />
              </div>
              
              {/* Stat number - más prominente */}
              <div className="stat-number mb-4">
                <CountUp end={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              
              <h3 className="text-lg font-bold text-foreground mb-3 tracking-tight">
                {stat.label}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
