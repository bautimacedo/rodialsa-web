import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fleetItems = [
  {
    id: 1,
    name: "Unidad Hot Oil HO-27",
    description: "Unidad de desparafinación de alta capacidad montada sobre chasis Scania",
    specs: ["Capacidad: 27,000 L", "Caldera de alta eficiencia", "Sistema de bomba doble"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2073&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Motobomba Industrial MB-15",
    description: "Sistema de bombeo de alta presión para operaciones de campo",
    specs: ["Presión máx: 500 PSI", "Caudal: 150 GPM", "Motor diesel CAT"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Caldera Móvil CM-500",
    description: "Caldera industrial de alta potencia para servicios de campo",
    specs: ["500,000 BTU/h", "Combustible dual", "Certificación ASME"],
    image: "https://images.unsplash.com/photo-1586864387789-628af9feed72?q=80&w=2070&auto=format&fit=crop",
  },
];

export const FleetSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % fleetItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + fleetItems.length) % fleetItems.length);
  };

  return (
    <section id="flota" className="section-padding bg-gradient-to-b from-secondary/50 to-background">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label mb-6">
            Nuestros Equipos
          </span>
          <h2 className="heading-section text-foreground mb-6">
            Equipos de{" "}
            <span className="text-[#6CA6E6]">Alta Tecnología</span>
          </h2>
          <p className="text-industrial max-w-2xl mx-auto">
            Contamos con una flota moderna de equipos diseñados y fabricados
            localmente para las exigencias de la industria petrolera argentina.
          </p>
        </motion.div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-2 gap-8 lg:gap-10">
          {fleetItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-3xl bg-card border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-[#6CA6E6]/10 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Premium gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-90" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                  {item.name}
                </h3>
                <p className="text-white/70 text-sm mb-5 leading-relaxed">
                  {item.description}
                </p>
                {/* Premium tech badges */}
                <div className="flex flex-wrap gap-2">
                  {item.specs.map((spec) => (
                    <span
                      key={spec}
                      className="badge-tech !bg-white/10 !text-white !border-white/20 backdrop-blur-md"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-card border border-border/50 shadow-lg"
          >
            <div className="aspect-[16/12] overflow-hidden">
              <img
                src={fleetItems[currentIndex].image}
                alt={fleetItems[currentIndex].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-90" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                {fleetItems[currentIndex].name}
              </h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                {fleetItems[currentIndex].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {fleetItems[currentIndex].specs.map((spec) => (
                  <span
                    key={spec}
                    className="badge-tech !bg-white/10 !text-white !border-white/20 backdrop-blur-md text-[10px]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full w-12 h-12 border-2 hover:bg-[#6CA6E6]/10 hover:border-[#6CA6E6]/50 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-3">
              {fleetItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-[#6CA6E6] scale-110"
                      : "bg-border hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full w-12 h-12 border-2 hover:bg-[#6CA6E6]/10 hover:border-[#6CA6E6]/50 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
