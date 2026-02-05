import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { MapPin, Phone, Mail, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, initEmailJS, isEmailJSConfigured } from "@/lib/emailjs";
import { sanitizeTemplateParams } from "@/lib/sanitize";
import { logger } from "@/lib/logger";
import { SuccessModal } from "@/components/ui/SuccessModal";

/** Cooldown entre envíos (ms) para mitigar abuso */
const SUBMIT_COOLDOWN_MS = 60_000;

const contactLocations = [
  {
    title: "Base Operativa",
    icon: MapPin,
    address: "José Franzo 715, Lote V1",
    city: "CP 8309 Parque Industrial Centenario",
    phone: "+54 0299 487 9373",
  },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    mensaje: "",
    website_url: "",
  });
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
        description: "Por favor, espere antes de enviar otro mensaje.",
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
      const templateParams = sanitizeTemplateParams({
        name: formData.nombre,
        email: formData.email,
        phone: formData.telefono || "No proporcionado",
        company: formData.empresa || "No proporcionado",
        message: formData.mensaje,
      });

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateContact,
        templateParams
      );

      lastSubmitTimeRef.current = Date.now();
      setFormData({
        nombre: "",
        empresa: "",
        email: "",
        telefono: "",
        mensaje: "",
        website_url: "",
      });
      setFormStartTime(null);
      setShowSuccessModal(true);
    } catch (error) {
      logger.error("Error al enviar el formulario:", error);
      toast({
        title: "Error al enviar",
        description: "Hubo un problema al enviar tu mensaje. Por favor, intenta nuevamente.",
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
    <section id="contacto" className="section-padding bg-background">
      <div className="industrial-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label mb-6">
            Contacto
          </span>
          <h2 className="heading-section text-foreground mb-6">
            ¿Listo para{" "}
            <span className="text-[#6CA6E6]">Trabajar Juntos</span>?
          </h2>
          <p className="text-industrial max-w-2xl mx-auto">
            Contáctenos para solicitar una cotización o resolver cualquier consulta
            sobre nuestros servicios y equipos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Formulario con diseño premium */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-2xl font-bold text-foreground mb-8 tracking-tight">
              Solicitar Cotización
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-semibold text-foreground/80 mb-2.5"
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
                    placeholder="Su nombre"
                    className="h-13 border-2 border-border/50 rounded-xl bg-secondary/30 focus:border-[#6CA6E6] focus:ring-4 focus:ring-[#6CA6E6]/10 transition-all duration-300 placeholder:text-muted-foreground/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="empresa"
                    className="block text-sm font-semibold text-foreground/80 mb-2.5"
                  >
                    Empresa
                  </label>
                  <Input
                    id="empresa"
                    name="empresa"
                    type="text"
                    value={formData.empresa}
                    onChange={handleChange}
                    placeholder="Nombre de la empresa"
                    className="h-13 border-2 border-border/50 rounded-xl bg-secondary/30 focus:border-[#6CA6E6] focus:ring-4 focus:ring-[#6CA6E6]/10 transition-all duration-300 placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-foreground/80 mb-2.5"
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
                    placeholder="correo@empresa.com"
                    className="h-13 border-2 border-border/50 rounded-xl bg-secondary/30 focus:border-[#6CA6E6] focus:ring-4 focus:ring-[#6CA6E6]/10 transition-all duration-300 placeholder:text-muted-foreground/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="telefono"
                    className="block text-sm font-semibold text-foreground/80 mb-2.5"
                  >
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
                    className="h-13 border-2 border-border/50 rounded-xl bg-secondary/30 focus:border-[#6CA6E6] focus:ring-4 focus:ring-[#6CA6E6]/10 transition-all duration-300 placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-sm font-semibold text-foreground/80 mb-2.5"
                >
                  Mensaje *
                </label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  value={formData.mensaje}
                  onChange={handleChange}
                  placeholder="Cuéntenos sobre su proyecto o consulta..."
                  className="min-h-[160px] resize-none border-2 border-border/50 rounded-xl bg-secondary/30 focus:border-[#6CA6E6] focus:ring-4 focus:ring-[#6CA6E6]/10 transition-all duration-300 placeholder:text-muted-foreground/50"
                />
              </div>

              {/* Campo Honeypot */}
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

              <div className="pt-2">
                <Button 
                  type="submit" 
                  variant="cta" 
                  size="lg" 
                  className="w-full h-14 text-base font-semibold shadow-lg shadow-[#6CA6E6]/25 hover:shadow-xl hover:shadow-[#6CA6E6]/35 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Enviando mensaje...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensaje
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Info panel premium */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-gradient-to-br from-secondary to-secondary/50 rounded-3xl p-8 border border-border/50 flex flex-col shadow-lg shadow-black/5"
          >
            {/* Direcciones */}
            <div className="mb-8">
              {contactLocations.map((location, index) => (
                <motion.div
                  key={location.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-border/50 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <location.icon className="w-5 h-5 text-[#6CA6E6]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground text-sm mb-1.5">
                      {location.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1 leading-relaxed">
                      {location.address}
                    </p>
                    <p className="text-xs text-muted-foreground/70 mb-2">
                      {location.city}
                    </p>
                    <a
                      href={`tel:${location.phone.replace(/\s/g, '')}`}
                      className="text-sm text-[#6CA6E6] hover:text-[#6CA6E6]/80 font-medium flex items-center gap-1.5 transition-colors duration-300"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {location.phone}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mapa */}
            <div className="rounded-2xl overflow-hidden border border-border/50 h-[350px] mb-8 flex-1 shadow-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3106.634!2d-68.1258064!3d-38.8508769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x960a4aa736d6f967%3A0x91c23d3d40f0d736!2zSm9zw6kgRnJhbnpvIDcxNSwgUTgzMDkgQ2VudGVuYXJpbywgTmV1cXXDqW4!5e0!3m2!1ses!2sar!4v1706700000000!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Base Operativa Rodial S.A. - José Franzo 715, Lote V1, Centenario, Neuquén"
              />
            </div>

            {/* Footer de contacto */}
            <div className="flex items-center justify-center pt-6 border-t border-border/50">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a
                  href="mailto:administracion@rodialsa.com"
                  className="text-sm text-foreground/80 hover:text-[#6CA6E6] font-medium transition-colors duration-300"
                >
                  administracion@rodialsa.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Modal de Éxito */}
        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="¡Mensaje enviado!"
          message="Nos pondremos en contacto a la brevedad."
        />
      </div>
    </section>
  );
};
