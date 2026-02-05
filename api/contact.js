/**
 * Endpoint serverless: POST /api/contact
 * Rate limit por IP, sanitización y envío vía EmailJS (credenciales en servidor).
 */
const { checkContactLimit } = require("./lib/rateLimit.js");
const { sendContact } = require("./lib/contact.js");

async function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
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

  if (!checkContactLimit(req)) {
    return res.status(429).json({
      error: "Demasiados envíos. Por favor, espere un momento.",
    });
  }

  try {
    const body = req.body != null ? req.body : await parseJsonBody(req);
    await sendContact(body);
    res.status(200).json({ ok: true });
  } catch (err) {
    const message = err.message || "Error al enviar el mensaje.";
    res.status(500).json({ error: message });
  }
};
