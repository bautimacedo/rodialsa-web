/**
 * Logger que solo escribe en consola en desarrollo.
 * En producción no se filtra información interna (errores de API, estructura, etc.).
 */

const isDev = import.meta.env.DEV;

export const logger = {
  warn: (...args: unknown[]) => {
    if (isDev) console.warn(...args);
  },
  error: (...args: unknown[]) => {
    if (isDev) console.error(...args);
  },
  log: (...args: unknown[]) => {
    if (isDev) console.log(...args);
  },
};
