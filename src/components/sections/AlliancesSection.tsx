import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Precargar todas las imágenes usando import.meta.glob
const logoModules = import.meta.glob('../../assets/logos/clientes/*.{png,jpg,jpeg,PNG,JPG,JPEG}', { 
  eager: true,
  import: 'default' 
}) as Record<string, string>;

// Extraer el nombre de la empresa del path del archivo
const extractCompanyName = (filePath: string): string => {
  const fileName = filePath.split('/').pop() || '';
  const nameWithoutExt = fileName.replace(/\.(png|jpg|jpeg|PNG|JPG|JPEG)$/i, '');
  return nameWithoutExt;
};

// Iterar directamente sobre las llaves del objeto devuelto por import.meta.glob
const alliances = Object.entries(logoModules).map(([filePath, imagePath]) => {
  const companyName = extractCompanyName(filePath);
  
  return {
    name: companyName,
    fileName: filePath.split('/').pop() || '',
    imagePath: typeof imagePath === 'string' ? imagePath : filePath,
  };
});

// Ordenar alfabéticamente para consistencia
alliances.sort((a, b) => a.name.localeCompare(b.name));

// Logos que necesitan escala mayor debido a su relación de aspecto
const boostedLogos = ['FOX', 'OLDELVAL', 'PAE', 'PLUSPETROL', 'TECHINT', 'TECNA', 'TECPETROL', 'TSB'];

// Componente interno para cada logo con manejo de error
const LogoCard = ({ alliance, index }: { alliance: typeof alliances[0]; index: number }) => {
  const [imageError, setImageError] = useState(false);
  const isBoosted = boostedLogos.includes(alliance.name);

  return (
    <div
      className={`flex-shrink-0 w-[calc((100vw-4rem)/3)] sm:w-[240px] md:w-[280px] h-[100px] sm:h-[140px] md:h-[150px] bg-white rounded-xl md:rounded-2xl p-3 sm:p-6 md:p-8 border border-border/40 shadow-sm flex items-center justify-center group hover:border-[#6CA6E6]/40 hover:shadow-lg hover:shadow-[#6CA6E6]/5 transition-all duration-500 relative ${isBoosted ? 'mx-2 sm:mx-4' : ''}`}
    >
      {!imageError ? (
        <img
          src={alliance.imagePath}
          alt={`${alliance.name} logo`}
          className={`h-14 w-auto object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ${
            isBoosted 
              ? 'sm:scale-[1.5] md:scale-[2.0] scale-[1.3]' 
              : ''
          }`}
          onError={() => {
            setImageError(true);
          }}
        />
      ) : (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center">
          <span className="text-foreground/70 font-semibold text-lg tracking-wide text-center px-4">
            {alliance.name}
          </span>
        </div>
      )}
    </div>
  );
};

export const AlliancesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const carouselRef = useRef<HTMLDivElement>(null);

  // Duplicar el array múltiples veces para efecto infinito suave
  const duplicatedAlliances = [...alliances, ...alliances, ...alliances];

  useEffect(() => {
    if (!isInView || !carouselRef.current) return;

    const carousel = carouselRef.current;
    let animationId: number;
    let position = 0;
    
    // Velocidad ultra-aumentada en mobile (duplicada)
    const getSpeed = () => {
      if (window.innerWidth < 768) return 1.6; // Mobile: velocidad duplicada (ultra-rápido)
      return 0.6; // Desktop: elegante pero fluido
    };
    
    // Ancho dinámico según viewport - ajustado para mostrar 3 logos en mobile
    const getItemWidth = () => {
      if (window.innerWidth < 768) {
        // Mobile: ancho fijo para que quepan exactamente 3 logos visibles
        // Considerando gap-4 (16px) y padding lateral, usamos ~110px por logo
        return 126; // 110px logo + 16px gap
      }
      return 300; // Desktop: 280px + 20px gap
    };
    
    let speed = getSpeed();
    let itemWidth = getItemWidth();
    const resetPoint = alliances.length * itemWidth;

    // Actualizar en resize
    const handleResize = () => {
      speed = getSpeed();
      itemWidth = getItemWidth();
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      position += speed;
      
      if (position >= resetPoint) {
        position = 0;
      }
      
      carousel.style.transform = `translateX(-${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [isInView, alliances.length]);

  return (
    <section id="alianzas" className="section-padding bg-gradient-to-b from-background to-secondary/30">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="section-label mb-6">
            Alianzas Estratégicas
          </span>
          <h2 className="heading-section text-foreground mb-6">
            Empresas que confían en nuestro{" "}
            <span className="text-[#6CA6E6]">compromiso</span>
          </h2>
          <p className="text-industrial max-w-2xl mx-auto">
            Trabajamos con los principales operadores de la industria petrolera,
            construyendo relaciones basadas en la excelencia y la confianza.
          </p>
        </motion.div>

        {/* Carrusel infinito premium */}
        <div className="relative overflow-hidden py-4 sm:py-6">
          <div 
            ref={carouselRef}
            className="flex gap-4 md:gap-8 will-change-transform"
            style={{ width: 'fit-content' }}
          >
            {duplicatedAlliances.map((alliance, index) => (
              <LogoCard key={`${alliance.name}-${index}`} alliance={alliance} index={index} />
            ))}
          </div>
          
          {/* Gradientes laterales premium */}
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-background via-background/80 to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
};
