import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Upload, X, FileText, Loader2, CheckCircle } from "lucide-react";
import { SuccessModal } from "@/components/ui/SuccessModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, initEmailJS, isEmailJSConfigured } from "@/lib/emailjs";
import { uploadFile } from "@/lib/cloudinary";
import { sanitizeTemplateParams } from "@/lib/sanitize";
import { logger } from "@/lib/logger";
import { hasPdfExtension } from "@/lib/fileValidation";

/** Cooldown entre envíos (ms) para mitigar abuso */
const SUBMIT_COOLDOWN_MS = 60_000;

export const CareersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingCV, setIsUploadingCV] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
    website_url: "",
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
      if (file.size <= 10 * 1024 * 1024) {
        setCvFile(file);
      } else {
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

    if (formStartTime) {
      const timeSpent = (Date.now() - formStartTime) / 1000;
      if (timeSpent < 3) {
        toast({
          title: "Error de validación",
          description: "Por favor, completa el formulario correctamente.",
          variant: "destructive",
        });
        return;
      }
    } else {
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
        user_phone: formData.telefono || "No indicado",
        message: formData.mensaje || "Sin mensaje adicional",
        cv_filename: cvFile.name,
        cv_url: cvUrl,
      });

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateCareers,
        templateParams
      );

      lastSubmitTimeRef.current = Date.now();
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        mensaje: "",
        website_url: "",
      });
      setCvFile(null);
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
            Sumate al equipo
          </span>
          <h2 className="heading-section text-slate-900 mb-4">
            ¿Querés trabajar con nosotros?
          </h2>
          <p className="text-slate-700 max-w-2xl mx-auto">
            Dejanos tu CV y contanos en qué te gustaría aportar. Revisamos todas las postulaciones.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto bg-white rounded-xl p-6 md:p-8 border border-[#E5E5E5] shadow-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-slate-900 mb-2">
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
                <label htmlFor="email" className="block text-sm font-medium text-slate-900 mb-2">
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
              <label htmlFor="telefono" className="block text-sm font-medium text-slate-900 mb-2">
                Teléfono
              </label>
              <Input
                id="telefono"
                name="telefono"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="+54 299 000-0000"
                className="h-12"
              />
            </div>

            <div>
              <label htmlFor="cv" className="block text-sm font-medium text-slate-900 mb-2">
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
                      aria-label="Quitar archivo"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">Formato requerido: PDF (máx. 10MB)</p>
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-sm font-medium text-slate-900 mb-2">
                Contanos brevemente tu experiencia, capacidades o en qué te gustaría trabajar
              </label>
              <Textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Tu experiencia, capacidades o área de interés..."
                className="min-h-[120px] resize-none"
              />
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="website_url" className="sr-only">No completar este campo</label>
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

            <Button
              type="submit"
              className="w-full h-12 bg-[#6CA6E6] hover:bg-[#6CA6E6]/80 text-white disabled:opacity-50 disabled:cursor-not-allowed"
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
                  Enviar postulación
                </>
              )}
            </Button>
          </form>
        </motion.div>

        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="¡Postulación enviada!"
          message="Gracias por tu interés en Rodial S.A. Revisamos todas las postulaciones y nos pondremos en contacto si tu perfil coincide con nuestras necesidades."
        />
      </div>
    </section>
  );
};
