/**
 * Postulación carreras: validación PDF, upload Cloudinary, envío EmailJS (server-side).
 */
const { sanitizeTemplateParams } = require("./sanitize.js");

const PDF_MAGIC = Buffer.from([0x25, 0x50, 0x44, 0x46]); // %PDF
const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

function hasPdfMagicBytes(buffer) {
  if (!buffer || buffer.length < 4) return false;
  return PDF_MAGIC.equals(buffer.subarray(0, 4));
}

function hasPdfExtension(filename) {
  return (filename || "").trim().toLowerCase().endsWith(".pdf");
}

async function uploadToCloudinary(fileBuffer, originalName) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;
  if (!cloudName || !uploadPreset) {
    throw new Error("Configuración de Cloudinary incompleta en el servidor.");
  }

  const FormData = require("form-data");
  const form = new FormData();
  form.append("file", fileBuffer, { filename: originalName || "cv.pdf" });
  form.append("upload_preset", uploadPreset);
  form.append("resource_type", "raw");
  form.append("malware_detection", "perception_point");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
    {
      method: "POST",
      body: form,
      headers: form.getHeaders(),
    }
  );

  const data = await res.json();
  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Error al subir el archivo.");
  }
  if (data.moderation?.some((m) => m.status === "rejected")) {
    throw new Error("El archivo fue rechazado por seguridad.");
  }
  return data.secure_url;
}

async function sendCareersEmail(params) {
  const {
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_CAREERS,
    EMAILJS_PRIVATE_KEY,
  } = process.env;

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_CAREERS || !EMAILJS_PRIVATE_KEY) {
    throw new Error("Configuración de EmailJS incompleta en el servidor.");
  }

  const payload = {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_CAREERS,
    template_params: params,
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

async function submitCareers(fields, fileBuffer, fileName) {
  if (!fileBuffer || !fileName) {
    throw new Error("CV requerido.");
  }
  if (!hasPdfExtension(fileName)) {
    throw new Error("Solo se permiten archivos con extensión .pdf.");
  }
  if (!hasPdfMagicBytes(fileBuffer)) {
    throw new Error("El archivo no parece ser un PDF válido.");
  }
  if (fileBuffer.length > 10 * 1024 * 1024) {
    throw new Error("El archivo no debe superar los 10MB.");
  }

  const cvUrl = await uploadToCloudinary(fileBuffer, fileName);

  const templateParams = sanitizeTemplateParams({
    user_name: fields.nombre ?? "",
    user_email: fields.email ?? "",
    user_phone: fields.telefono ?? "",
    puesto: fields.puesto ?? "Búsqueda Espontánea",
    lugar: fields.lugar ?? "No especificado",
    message: fields.mensaje ?? "Sin mensaje adicional",
    cv_filename: fileName,
    cv_url: cvUrl,
    subject: `[CV RODIAL] - Postulación para: ${fields.puesto ?? "Búsqueda Espontánea"}`,
  });

  await sendCareersEmail(templateParams);
}

module.exports = { submitCareers };
