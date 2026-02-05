import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Briefcase, MapPin, CheckCircle, Upload, X, FileText, ClipboardList, Loader2 } from "lucide-react";
import { SuccessModal } from "@/components/ui/SuccessModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { LISTA_VACANTES, type Vacante } from "@/data/vacantes";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, initEmailJS, isEmailJSConfigured } from "@/lib/emailjs";
import { uploadFile } from "@/lib/cloudinary";
import { sanitizeTemplateParams } from "@/lib/sanitize";
import { logger } from "@/lib/logger";
import { hasPdfExtension } from "@/lib/fileValidation";

/** Cooldown entre envíos (ms) para mitigar abuso */
const SUBMIT_COOLDOWN_MS = 60_000;

// Filtrar solo vacantes activas
const vacantesActivas = LISTA_VACANTES.filter((v) => v.estado === "Abierta");

export const CareersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedVacante, setSelectedVacante] = useState<Vacante | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingCV, setIsUploadingCV] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
    website_url: "", // Campo honeypot (debe estar vacío)
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [formStartTime, setFormStartTime] = useState<number | null>(null);
  const lastSubmitTimeRef = useRef<number>(0);

  useEffect(() => {
    initEmailJS();
  }, []);

  useEffect(() => {
    if (!formStartTime && (formData.nombre || formData.email)) {
      setFormStartTime(Date.now());
    }
  }, [formData.nombre, formData.email, formStartTime]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validación estricta: tipo MIME + extensión .pdf (magic bytes se validan al subir)
      if (file.type !== "application/pdf" || !hasPdfExtension(file)) {
        e.target.value = "";
        setCvFile(null);
        toast({
          title: "Formato no permitido",
          description: "Solo se permiten archivos PDF por razones de seguridad.",
          variant: "destructive",
        });
        return;
      }

      // Validar tamaño
      if (file.size <= 10 * 1024 * 1024) {
        // 10MB max
        setCvFile(file);
      } else {
        // Limpiar el input si el archivo es muy grande
        e.target.value = "";
        setCvFile(null);
        toast({
          title: "Archivo muy grande",
          description: "El archivo no debe superar los 10MB.",
          variant: "destructive",
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación de seguridad: Honeypot
    if (formData.website_url) {
      logger.warn("Bot detected: honeypot field filled");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTimeRef.current < SUBMIT_COOLDOWN_MS) {
      toast({
        title: "Espere un momento",
        description: "Por favor, espere antes de enviar otra postulación.",
        variant: "destructive",
      });
      return;
    }

    // Validación de seguridad: Tiempo mínimo
    if (formStartTime) {
      const timeSpent = (Date.now() - formStartTime) / 1000; // en segundos
      if (timeSpent < 3) {
        toast({
          title: "Error de validación",
          description: "Por favor, completa el formulario correctamente.",
          variant: "destructive",
        });
        return;
      }
    } else {
      // Si no hay tiempo registrado, es sospechoso
      toast({
        title: "Error de validación",
        description: "Por favor, completa el formulario correctamente.",
        variant: "destructive",
      });
      return;
    }
    
    if (!cvFile) {
      toast({
        title: "CV requerido",
        description: "Por favor, adjunta tu CV.",
        variant: "destructive",
      });
      return;
    }

    if (!isEmailJSConfigured()) {
      toast({
        title: "Error de configuración",
        description: "El servicio de email no está configurado correctamente.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      setIsUploadingCV(true);
      let cvUrl: string;
      try {
        cvUrl = await uploadFile(cvFile);
      } catch (uploadError) {
        logger.error("Error al subir CV a Cloudinary:", uploadError);
        throw new Error(
          uploadError instanceof Error
            ? uploadError.message
            : "Error al subir el CV. Por favor, intenta nuevamente."
        );
      } finally {
        setIsUploadingCV(false);
      }

      const templateParams = sanitizeTemplateParams({
        user_name: formData.nombre,
        user_email: formData.email,
        user_phone: formData.telefono,
        puesto: selectedVacante?.puesto || "Búsqueda Espontánea",
        lugar: selectedVacante?.lugar || "No especificado",
        message: formData.mensaje || "Sin mensaje adicional",
        cv_filename: cvFile.name,
        cv_url: cvUrl,
        subject: `[CV RODIAL] - Postulación para: ${selectedVacante?.puesto || "Búsqueda Espontánea"}`,
      });

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateCareers,
        templateParams
      );

      lastSubmitTimeRef.current = Date.now();
      setIsDialogOpen(false);
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        mensaje: "",
        website_url: "",
      });
      setCvFile(null);
      setSelectedVacante(null);
      setFormStartTime(null);
      setShowSuccessModal(true);
    } catch (error) {
      logger.error("Error al enviar el formulario:", error);
      toast({
        title: "Error al enviar",
        description: "Hubo un problema al enviar tu postulación. Por favor, intenta nuevamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let value = e.target.value;
    if (e.target.name === "telefono") {
      value = value.replace(/[^\d+\s-]/g, "");
    }
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: value,
    }));
  };

  const openForm = (vacante?: Vacante) => {
    setSelectedVacante(vacante || null);
    setIsDialogOpen(true);
  };

  return (
    <section id="empleos" className="section-padding bg-[#F5F5F5]">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#6CA6E6] font-semibold text-sm uppercase tracking-wider mb-4">
            Carreras
          </span>
          <h2 className="heading-section text-slate-900 mb-4">
            Trabaja con{" "}
            <span className="text-[#6CA6E6]">Rodial S.A.</span>
          </h2>
          <p className="text-slate-700 max-w-2xl mx-auto">
            Únete a nuestro equipo y forma parte de la industria petrolera más
            importante de Argentina.
          </p>
        </motion.div>

        {vacantesActivas.length > 0 ? (
          /* Vacantes Abiertas */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vacantesActivas.map((vacante, index) => (
              <motion.div
                key={vacante.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F5F5F5] rounded-xl p-6 border border-[#E5E5E5] hover:border-[#6CA6E6]/50 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {vacante.puesto}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-3">
                      <MapPin className="w-4 h-4 text-[#6CA6E6]" />
                      <span>{vacante.lugar}</span>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    {vacante.estado}
                  </Badge>
                </div>

                {/* Descripción de Tareas */}
                <div className="mb-4 flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <ClipboardList className="w-4 h-4 text-[#6CA6E6]" />
                    <h4 className="text-sm font-semibold text-slate-900">
                      Descripción de tareas
                    </h4>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-4 leading-relaxed">
                    {vacante.descripcion}
                  </p>
                </div>

                <Button
                  onClick={() => openForm(vacante)}
                  className="mt-auto bg-[#6CA6E6] hover:bg-[#6CA6E6]/80 text-white"
                >
                  <Briefcase className="w-4 h-4 mr-2" />
                  Postularse
                </Button>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Estado Vacío */
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl p-8 md:p-12 border-2 border-[#6CA6E6]/20 text-center shadow-sm"
          >
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#6CA6E6]/10 flex items-center justify-center">
                <Briefcase className="w-10 h-10 text-[#6CA6E6]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                No hay vacantes abiertas actualmente
              </h3>
              <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed">
                Si quieres enviarnos tu CV para futuras búsquedas, puedes hacerlo a través de nuestro formulario de contacto.
              </p>
              <Button
                onClick={() => {
                  // Scroll suave al formulario de contacto
                  const contactSection = document.querySelector("#contacto");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                size="lg"
                className="bg-[#6CA6E6] hover:bg-[#6CA6E6]/80 text-white shadow-md hover:shadow-lg transition-all duration-300"
              >
                <Upload className="w-5 h-5 mr-2" />
                Ir al Formulario de Contacto
              </Button>
            </div>
          </motion.div>
        )}

        {/* Formulario de Postulación */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl text-slate-900">
                {selectedVacante
                  ? `Postularse: ${selectedVacante.puesto}`
                  : "Enviar CV - Búsqueda Espontánea"}
              </DialogTitle>
              <DialogDescription className="text-slate-600">
                Completa el formulario y adjunta tu CV. Nos pondremos en
                contacto contigo.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              {/* Campo oculto para el puesto (pre-cargado) */}
              {selectedVacante && (
                <div className="bg-[#F5F5F5] rounded-lg p-3 border border-[#E5E5E5]">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold">Puesto:</span> {selectedVacante.puesto}
                  </p>
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold">Lugar:</span> {selectedVacante.lugar}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-medium text-slate-900 mb-2"
                  >
                    Nombre completo *
                  </label>
                  <Input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="h-12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-900 mb-2"
                  >
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="correo@ejemplo.com"
                    className="h-12"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="telefono"
                  className="block text-sm font-medium text-slate-900 mb-2"
                >
                  Teléfono *
                </label>
                <Input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+54 299 000-0000"
                  pattern="^\+54\s?\d{2,3}\s?\d{3,4}\s?-?\d{4}$"
                  className="h-12"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Formato: +54 299 000-0000
                </p>
              </div>

              <div>
                <label
                  htmlFor="cv"
                  className="block text-sm font-medium text-slate-900 mb-2"
                >
                  CV (PDF) *
                </label>
                <div className="flex items-center gap-4">
                  <Input
                    id="cv"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="h-12"
                    required
                  />
                  {cvFile && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <FileText className="w-4 h-4" />
                      <span className="truncate max-w-[200px]">{cvFile.name}</span>
                      <button
                        type="button"
                        onClick={() => setCvFile(null)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Formato requerido: PDF (Máx. 10MB)
                </p>
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-sm font-medium text-slate-900 mb-2"
                >
                  Mensaje adicional (opcional)
                </label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  placeholder="Cuéntanos sobre tu experiencia y por qué te interesa trabajar con nosotros..."
                  className="min-h-[120px] resize-none"
                />
              </div>

              {/* Campo Honeypot - Oculto para bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url" className="sr-only">
                  No completar este campo
                </label>
                <Input
                  id="website_url"
                  name="website_url"
                  type="text"
                  value={formData.website_url}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute opacity-0 pointer-events-none"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting || isUploadingCV}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-[#6CA6E6] hover:bg-[#6CA6E6]/80 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting || isUploadingCV}
                >
                  {isUploadingCV ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Subiendo CV...
                    </>
                  ) : isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Enviando postulación...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Enviar Postulación
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Modal de Éxito */}
        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="¡Postulación enviada con éxito!"
          message="Gracias por interesarte en Rodial S.A. Nos pondremos en contacto contigo pronto."
        />
      </div>
    </section>
  );
};
