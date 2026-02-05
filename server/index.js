/**
 * Servidor Express para desarrollo local: expone /api/contact y /api/careers.
 * En producción desplegar este servidor o la API en el entorno que se use.
 */
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const express = require("express");

const contactHandler = require("../api/contact.js");
const careersHandler = require("../api/careers.js");

const app = express();
const PORT = process.env.API_PORT || 3001;

app.post("/api/contact", express.json({ limit: "1mb" }), (req, res) => {
  contactHandler(req, res).catch((err) => {
    res.status(500).json({ error: err.message || "Error al enviar." });
  });
});

app.post("/api/careers", (req, res) => {
  careersHandler(req, res).catch((err) => {
    res.status(500).json({ error: err.message || "Error al enviar." });
  });
});

app.listen(PORT, () => {
  console.log(`API rodando en http://localhost:${PORT}`);
});
