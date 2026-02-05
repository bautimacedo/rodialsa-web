/**
 * Sanitización server-side (misma lógica que frontend) para parámetros de plantillas.
 */
const HTML_ENTITIES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
};
const RE_HTML = /[&<>"'/]/g;

function escapeHtml(str) {
  if (typeof str !== "string") return "";
  return str.replace(RE_HTML, (c) => HTML_ENTITIES[c] ?? c);
}

function sanitizeTemplateParams(params) {
  const out = { ...params };
  for (const key of Object.keys(out)) {
    if (typeof out[key] === "string") out[key] = escapeHtml(out[key]);
  }
  return out;
}

module.exports = { escapeHtml, sanitizeTemplateParams };
