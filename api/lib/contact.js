/**
 * Envío de formulario de contacto vía EmailJS REST API (server-side).
 * Las credenciales no se exponen en el cliente.
 */
const { sanitizeTemplateParams } = require("./sanitize.js");

const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

async function sendContact(body) {
  const {
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_CONTACT,
    EMAILJS_PRIVATE_KEY,
  } = process.env;

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_CONTACT || !EMAILJS_PRIVATE_KEY) {
    throw new Error("Configuración de EmailJS incompleta en el servidor.");
  }

  const templateParams = sanitizeTemplateParams({
    name: body.name ?? "",
    email: body.email ?? "",
    phone: body.phone ?? "No proporcionado",
    company: body.company ?? "No proporcionado",
    message: body.message ?? "",
  });

  const payload = {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_CONTACT,
    template_params: templateParams,
    accessToken: EMAILJS_PRIVATE_KEY,
  };

  const res = await fetch(EMAILJS_SEND_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`EmailJS: ${res.status} ${text}`);
  }
}

module.exports = { sendContact };
