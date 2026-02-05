/**
 * Sanitización para prevenir XSS en contenido enviado a plantillas de correo (EmailJS).
 * Escapa caracteres HTML para que las variables se muestren como texto, no como código.
 */

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
};

const RE_HTML = /[&<>"'/]/g;

/**
 * Escapa una cadena para inserción segura en HTML (p. ej. en plantillas de correo).
 * Previene inyección de scripts y etiquetas en clientes que renderizan HTML.
 */
export function escapeHtml(str: string): string {
  if (typeof str !== "string") return "";
  return str.replace(RE_HTML, (char) => HTML_ENTITIES[char] ?? char);
}

/**
 * Sanitiza un objeto de parámetros para plantillas: todos los valores string se escapan.
 */
export function sanitizeTemplateParams<T extends Record<string, unknown>>(
  params: T
): T {
  const out = { ...params } as T;
  for (const key of Object.keys(out)) {
    const v = out[key];
    if (typeof v === "string") {
      (out as Record<string, unknown>)[key] = escapeHtml(v);
    }
  }
  return out;
}

/**
 * Escapa un valor para uso seguro en CSS (p. ej. variables --color-*).
 * Evita inyección de </style> o <script> si el valor viniera de fuente no confiable.
 * No escapa ; ni } para no romper valores como hsl() o rgb().
 */
export function escapeCssValue(value: string): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\\/g, "\\\\")
    .replace(/</g, "\\3c ")
    .replace(/>/g, "\\3e ");
}
