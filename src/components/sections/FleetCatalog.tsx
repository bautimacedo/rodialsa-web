import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Truck, Settings, Radio, Check, X, ChevronDown, ChevronUp, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

// NOTA DE SEGURIDAD: Las imágenes deben ser editadas para ocultar patentes antes de subirlas a producción.

type ServiceType = "Hot Oil" | "Hot Oil y Vapor" | "Super Heat";

interface Equipment {
  id: string;
  model: string;
  serviceType: ServiceType;
  chassis: string;
  pump: string;
  boiler: string;
  flowmeter: boolean;
  telemetry: boolean;
  maxTemp: string;
  imageFileName: string;
}

const equipmentData: Equipment[] = [
  {
    id: "HO23",
    model: "HO23",
    serviceType: "Hot Oil y Vapor",
    chassis: "Scania",
    pump: "Gardner Denver",
    boiler: "GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "HO23.JPG",
  },
  {
    id: "HO25",
    model: "HO25",
    serviceType: "Hot Oil",
    chassis: "Volvo",
    pump: "Gardner Denver",
    boiler: "GLP",
    flowmeter: false,
    telemetry: false,
    maxTemp: "90°C",
    imageFileName: "HO25.JPG",
  },
  {
    id: "HO26",
    model: "HO26",
    serviceType: "Hot Oil",
    chassis: "Volvo",
    pump: "SIAM",
    boiler: "Gasoil",
    flowmeter: false,
    telemetry: false,
    maxTemp: "90°C",
    imageFileName: "HO26 002.jpg",
  },
  {
    id: "HO27",
    model: "HO27",
    serviceType: "Hot Oil",
    chassis: "Scania",
    pump: "NOV MSW",
    boiler: "GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "FOTOS EN CAMPO HO27_8.jpg",
  },
  {
    id: "HO29",
    model: "HO29",
    serviceType: "Super Heat",
    chassis: "Semirremolque Patronelli",
    pump: "Gardner Denver",
    boiler: "Doble Caldera: GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "HO29.jpeg",
  },
  {
    id: "HO32",
    model: "HO32",
    serviceType: "Hot Oil",
    chassis: "Scania",
    pump: "SIAM",
    boiler: "GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "IMG_3802 HO32.JPG",
  },
  {
    id: "HO35",
    model: "HO35",
    serviceType: "Hot Oil",
    chassis: "Scania",
    pump: "SIAM",
    boiler: "GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "HO35.jpg",
  },
  {
    id: "HO36",
    model: "HO36",
    serviceType: "Hot Oil",
    chassis: "Scania",
    pump: "Gardner Denver",
    boiler: "GLP",
    flowmeter: false,
    telemetry: false,
    maxTemp: "90°C",
    imageFileName: "HO36 1.jpg",
  },
  {
    id: "HO37",
    model: "HO37",
    serviceType: "Hot Oil y Vapor",
    chassis: "Scania",
    pump: "Gardner Denver",
    boiler: "Gasoil",
    flowmeter: false,
    telemetry: false,
    maxTemp: "90°C",
    imageFileName: "HO37 FOTO.JPG",
  },
  {
    id: "HO38",
    model: "HO38",
    serviceType: "Hot Oil y Vapor",
    chassis: "Mercedes Benz",
    pump: "Gardner Denver",
    boiler: "GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "HO38_LATERAL.jpeg",
  },
  {
    id: "HO39",
    model: "HO39",
    serviceType: "Hot Oil y Vapor",
    chassis: "Scania",
    pump: "SIAM",
    boiler: "GLP",
    flowmeter: true,
    telemetry: true,
    maxTemp: "90°C",
    imageFileName: "HO39.jpeg",
  },
];

type FilterType = "Todos" | "Hot Oil" | "Vapor" | "Super Heat";

const getServiceTypeColor = (type: ServiceType): string => {
  switch (type) {
    case "Hot Oil":
      return "bg-[#6CA6E6] text-primary-foreground";
    case "Hot Oil y Vapor":
      return "bg-[#4A90E2] text-primary-foreground";
    case "Super Heat":
      return "bg-[#E67E22] text-primary-foreground";
    default:
      return "bg-[#6CA6E6] text-primary-foreground";
  }
};

const EquipmentCard = ({ equipment }: { equipment: Equipment }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-xl bg-card border border-border hover:border-[#6CA6E6]/50 transition-all duration-300 hover:shadow-lg"
    >
      {/* Imagen del equipo - NOTA: Las imágenes deben ser editadas para ocultar patentes antes de producción */}
      <div className="aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#6CA6E6]/10 to-[#B4B0B1]/10 relative rounded-t-xl cursor-pointer group/image" onClick={() => setIsImageDialogOpen(true)}>
        <img
          src={`/equipos/${equipment.imageFileName}`}
          alt={`Unidad ${equipment.serviceType} ${equipment.model} - Equipo de desparafinación Rodial`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover/image:scale-105"
          onError={(e) => {
            // Fallback a placeholder si la imagen no se carga
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        {/* Overlay con botón de zoom */}
        <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover/image:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
              <ZoomIn className="w-6 h-6 text-[#6CA6E6]" />
            </div>
          </div>
        </div>
        {/* Badge de tipo de servicio */}
        <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10">
          <Badge className={cn("text-[10px] md:text-xs font-semibold px-2 py-0.5", getServiceTypeColor(equipment.serviceType))}>
            {equipment.serviceType}
          </Badge>
        </div>
      </div>

      <div className="p-4 md:p-6">
        {/* Título del modelo */}
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 md:mb-4">{equipment.model}</h3>

        {/* 3 datos clave rápidos */}
        <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
          <div className="flex items-center gap-2 md:gap-3 text-sm">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#6CA6E6]/10 flex items-center justify-center flex-shrink-0">
              <Truck className="w-4 h-4 md:w-5 md:h-5 text-[#6CA6E6]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-[10px] md:text-xs">Chasis</p>
              <p className="font-semibold text-foreground text-sm md:text-base truncate">{equipment.chassis}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3 text-sm">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#6CA6E6]/10 flex items-center justify-center flex-shrink-0">
              <Settings className="w-4 h-4 md:w-5 md:h-5 text-[#6CA6E6]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-[10px] md:text-xs">Bomba</p>
              <p className="font-semibold text-foreground text-sm md:text-base truncate">{equipment.pump}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3 text-sm">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#6CA6E6]/10 flex items-center justify-center flex-shrink-0">
              <Radio className="w-4 h-4 md:w-5 md:h-5 text-[#6CA6E6]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-[10px] md:text-xs">Telemetría</p>
              <p className="font-semibold text-foreground flex items-center gap-2 text-sm md:text-base">
                {equipment.telemetry ? (
                  <>
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-green-600 flex-shrink-0" />
                    <span>Sí</span>
                  </>
                ) : (
                  <>
                    <X className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground flex-shrink-0" />
                    <span>No</span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Botón para ver especificaciones */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full group/btn text-xs md:text-sm py-2 md:py-2.5">
              Ver Especificaciones
              <Settings className="w-3 h-3 md:w-4 md:h-4 transition-transform group-hover/btn:rotate-90" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl">{equipment.model} - Ficha Técnica</DialogTitle>
              <DialogDescription>
                Especificaciones técnicas completas del equipo
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px] font-semibold">Especificación</TableHead>
                    <TableHead className="font-semibold">Valor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Modelo</TableCell>
                    <TableCell className="font-semibold">{equipment.model}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Tipo de Servicio</TableCell>
                    <TableCell>
                      <Badge className={cn("text-xs", getServiceTypeColor(equipment.serviceType))}>
                        {equipment.serviceType}
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Chasis</TableCell>
                    <TableCell className="font-semibold">{equipment.chassis}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Bomba</TableCell>
                    <TableCell className="font-semibold">{equipment.pump}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Caldera</TableCell>
                    <TableCell className="font-semibold">{equipment.boiler}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Caudalímetro</TableCell>
                    <TableCell className="font-semibold flex items-center gap-2">
                      {equipment.flowmeter ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Sí</span>
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4 text-muted-foreground" />
                          <span>No</span>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Telemetría</TableCell>
                    <TableCell className="font-semibold flex items-center gap-2">
                      {equipment.telemetry ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Sí</span>
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4 text-muted-foreground" />
                          <span>No</span>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground">Temperatura Máxima</TableCell>
                    <TableCell className="font-semibold text-[#6CA6E6]">{equipment.maxTemp}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </DialogContent>
        </Dialog>

        {/* Lightbox para imagen — vista grande al hacer clic */}
        <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
          <DialogContent 
            className="max-w-[98vw] max-h-[98vh] w-full h-full p-0 bg-black/90 border-none shadow-none flex items-center justify-center"
            onClick={() => setIsImageDialogOpen(false)}
          >
            <div className="relative w-full h-full min-h-[80vh] flex items-center justify-center p-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsImageDialogOpen(false);
                }}
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300"
                aria-label="Cerrar"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={`/equipos/${equipment.imageFileName}`}
                alt={`Unidad ${equipment.serviceType} ${equipment.model} - Equipo de desparafinación Rodial, vista ampliada`}
                className="w-full h-full max-w-[95vw] max-h-[90vh] min-h-[70vh] object-contain rounded-lg shadow-2xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/placeholder.svg";
                }}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </motion.div>
  );
};

export const FleetCatalog = () => {
  const ref = useRef<HTMLElement>(null);
  const catalogRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState<FilterType>("Todos");
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detectar si es mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const filters: FilterType[] = ["Todos", "Hot Oil", "Vapor", "Super Heat"];

  const filteredEquipment = equipmentData.filter((equipment) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Vapor") return equipment.serviceType === "Hot Oil y Vapor";
    if (activeFilter === "Hot Oil") return equipment.serviceType === "Hot Oil";
    if (activeFilter === "Super Heat") return equipment.serviceType === "Super Heat";
    return true;
  });

  // Lógica de límite: 2 en mobile, 3 en desktop
  const shouldLimitResults = activeFilter === "Todos" || activeFilter === "Vapor" || activeFilter === "Hot Oil";
  const initialLimit = isMobile ? 2 : 3;
  const displayedEquipment = shouldLimitResults && !showAll
    ? filteredEquipment.slice(0, initialLimit)
    : filteredEquipment;

  const hasMoreEquipment = shouldLimitResults && filteredEquipment.length > initialLimit && !showAll;
  const cantidadRestante = filteredEquipment.length - initialLimit;

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
    setShowAll(false); // Resetear el estado al cambiar de filtro
    // Scroll suave al inicio de la sección
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleToggleShowAll = () => {
    if (showAll) {
      // Colapsar: scroll suave hacia arriba
      setShowAll(false);
      setTimeout(() => {
        catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      // Expandir
      setShowAll(true);
      // Scroll suave hacia el botón después de expandir
      setTimeout(() => {
        const buttonElement = document.getElementById("show-all-button");
        buttonElement?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  };

  return (
    <section id="catalogo-flota" ref={ref} className="section-padding bg-secondary">
      <div className="industrial-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="inline-block text-[#6CA6E6] font-semibold text-sm uppercase tracking-wider mb-4">
            Catálogo de Equipos
          </span>
          <h2 className="heading-section text-foreground mb-4">
            <span className="text-[#6CA6E6]">Nuestros Equipos</span>
          </h2>
          <p className="text-industrial max-w-2xl mx-auto">
            Nuestros equipos completos de unidades Hot Oil diseñadas y fabricadas para las exigencias
            de la industria petrolera argentina.
          </p>
        </motion.div>

        {/* Filtros rápidos */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12"
        >
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => handleFilterChange(filter)}
              size="sm"
              className={cn(
                "transition-all duration-300 text-xs md:text-sm",
                activeFilter === filter && "shadow-md"
              )}
            >
              {filter}
            </Button>
          ))}
        </motion.div>

        {/* Grid de equipos */}
        <div ref={catalogRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pb-4 md:pb-0">
          {displayedEquipment.map((equipment, index) => {
            // Los primeros (2 en mobile, 3 en desktop) siempre tienen animación inicial
            // Los restantes (cuando se expande) tienen animación fade-in suave
            const currentInitialLimit = isMobile ? 2 : 3;
            const isInitial = index < currentInitialLimit;
            const isNewlyExpanded = shouldLimitResults && showAll && index >= currentInitialLimit;
            
            return (
              <motion.div
                key={equipment.id}
                initial={isInitial 
                  ? { opacity: 0, y: 30 } 
                  : isNewlyExpanded 
                    ? { opacity: 0 } 
                    : { opacity: 1, y: 0 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: isNewlyExpanded ? 0.6 : 0.5, 
                  delay: isInitial 
                    ? index * 0.05 
                    : isNewlyExpanded 
                      ? (index - currentInitialLimit) * 0.08 
                      : 0
                }}
              >
                <EquipmentCard equipment={equipment} />
              </motion.div>
            );
          })}
        </div>

        {/* Botón Toggle Ver Equipos */}
        {shouldLimitResults && filteredEquipment.length > initialLimit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center mt-6 md:mt-8"
          >
            <Button
              id="show-all-button"
              variant="outline"
              onClick={handleToggleShowAll}
              className="group/btn gap-2"
              size="lg"
            >
              {showAll ? (
                <>
                  Mostrar Menos
                  <ChevronUp className="w-5 h-5 transition-transform group-hover/btn:-translate-y-1" />
                </>
              ) : (
                <>
                  Ver los {cantidadRestante} equipos restantes
                  <ChevronDown className="w-5 h-5 transition-transform group-hover/btn:translate-y-1" />
                </>
              )}
            </Button>
          </motion.div>
        )}

        {filteredEquipment.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">No se encontraron equipos con el filtro seleccionado.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

