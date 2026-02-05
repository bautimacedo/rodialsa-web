/**
 * Validación de archivos para subida segura (CV en PDF).
 * Comprueba magic bytes y extensión para evitar bypass client-side.
 */

/** Cabecera PDF: %PDF (0x25 0x50 0x44 0x46) */
const PDF_MAGIC = new Uint8Array([0x25, 0x50, 0x44, 0x46]);

const MAX_PDF_HEADER_BYTES = 4;

/**
 * Comprueba que el archivo sea un PDF real por magic bytes.
 * Debe llamarse después de comprobar file.type para defensa en profundidad.
 */
export async function hasPdfMagicBytes(file: File): Promise<boolean> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const buf = reader.result as ArrayBuffer;
      if (buf.byteLength < MAX_PDF_HEADER_BYTES) {
        resolve(false);
        return;
      }
      const bytes = new Uint8Array(buf, 0, MAX_PDF_HEADER_BYTES);
      const match =
        bytes[0] === PDF_MAGIC[0] &&
        bytes[1] === PDF_MAGIC[1] &&
        bytes[2] === PDF_MAGIC[2] &&
        bytes[3] === PDF_MAGIC[3];
      resolve(match);
    };
    reader.onerror = () => resolve(false);
    reader.readAsArrayBuffer(file.slice(0, MAX_PDF_HEADER_BYTES));
  });
}

/**
 * Comprueba que el nombre del archivo tenga extensión .pdf (case-insensitive).
 */
export function hasPdfExtension(file: File): boolean {
  const name = (file.name || "").trim().toLowerCase();
  return name.endsWith(".pdf");
}

/**
 * Validación completa: extensión .pdf + magic bytes %PDF.
 */
export async function validatePdfFile(file: File): Promise<{
  valid: boolean;
  reason?: string;
}> {
  if (!hasPdfExtension(file)) {
    return { valid: false, reason: "Solo se permiten archivos con extensión .pdf." };
  }
  const hasMagic = await hasPdfMagicBytes(file);
  if (!hasMagic) {
    return { valid: false, reason: "El archivo no parece ser un PDF válido." };
  }
  return { valid: true };
}
