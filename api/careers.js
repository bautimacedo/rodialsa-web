/**
 * Endpoint serverless: POST /api/careers (multipart: file + fields)
 * Rate limit por IP, validación PDF, upload Cloudinary y EmailJS en servidor.
 */
const fs = require("fs");
const path = require("path");
const { checkCareersLimit } = require("./lib/rateLimit.js");
const { submitCareers } = require("./lib/careers.js");

const formidableModule = require("formidable");
const IncomingFormClass =
  formidableModule.IncomingForm || formidableModule.Formidable;
const defaultFn = formidableModule.default || formidableModule.formidable;
// Formidable v3: usar clase IncomingForm (export nombrado) o la función default
const createForm =
  typeof IncomingFormClass === "function"
    ? (opts) => new IncomingFormClass(opts)
    : typeof defaultFn === "function"
      ? defaultFn
      : null;

if (typeof createForm !== "function") {
  const logPath = path.join(__dirname, "..", ".cursor", "debug.log");
  try {
    fs.appendFileSync(
      logPath,
      JSON.stringify({
        message: "formidable export shape",
        data: {
          keys: Object.keys(formidableModule),
          typeofIncomingForm: typeof formidableModule.IncomingForm,
          typeofDefault: typeof formidableModule.default,
        },
        timestamp: Date.now(),
      }) + "\n"
    );
  } catch (_) {}
  throw new Error(
    "formidable: IncomingForm/default no encontrados. Ver .cursor/debug.log"
  );
}

function parseMultipart(req) {
  return new Promise((resolve, reject) => {
    const form = createForm({
      maxFileSize: 10 * 1024 * 1024,
      maxFiles: 1,
    });
    form.parse(req, (err, fields, files) => {
      if (err) return reject(err);
      resolve({ fields, files });
    });
  });
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  if (!checkCareersLimit(req)) {
    return res.status(429).json({
      error: "Demasiados envíos. Por favor, espere un momento.",
    });
  }

  try {
    const { fields, files } = await parseMultipart(req);
    const file = Array.isArray(files.cv) ? files.cv[0] : files.cv;
    if (!file?.filepath) {
      return res.status(400).json({ error: "CV requerido." });
    }

    const buffer = fs.readFileSync(file.filepath);
    const fieldsMap = {
      nombre: fields.nombre?.[0],
      email: fields.email?.[0],
      telefono: fields.telefono?.[0],
      mensaje: fields.mensaje?.[0],
      puesto: fields.puesto?.[0] ?? "Búsqueda Espontánea",
      lugar: fields.lugar?.[0] ?? "No especificado",
    };

    await submitCareers(fieldsMap, buffer, file.originalFilename || file.newFilename);
    res.status(200).json({ ok: true });
  } catch (err) {
    const message = err.message || "Error al enviar la postulación.";
    res.status(400).json({ error: message });
  }
};
