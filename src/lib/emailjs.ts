import emailjs from "@emailjs/browser";

// Configuración centralizada de EmailJS
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
  templateContact: import.meta.env.VITE_EMAILJS_TEMPLATE_CONTACT || "",
  templateCareers: import.meta.env.VITE_EMAILJS_TEMPLATE_CAREERS || "",
};

// Inicializar EmailJS
export const initEmailJS = () => {
  if (EMAILJS_CONFIG.publicKey) {
    emailjs.init(EMAILJS_CONFIG.publicKey);
  }
};

// Función helper para validar configuración
export const isEmailJSConfigured = (): boolean => {
  return !!(
    EMAILJS_CONFIG.serviceId &&
    EMAILJS_CONFIG.publicKey &&
    (EMAILJS_CONFIG.templateContact || EMAILJS_CONFIG.templateCareers)
  );
};

