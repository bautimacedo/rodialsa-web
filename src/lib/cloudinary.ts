/**
 * Servicio para subir archivos a Cloudinary con seguridad avanzada.
 * Valida PDF por magic bytes y extensión antes de subir.
 */

import { validatePdfFile } from "./fileValidation";

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  format: string;
  bytes: number;
  moderation?: Array<{
    status: string;
    kind: string;
    response?: {
      action?: string;
      label?: string;
    };
  }>;
  [key: string]: any;
}

interface CloudinaryErrorResponse {
  error: {
    message: string;
    http_code?: number;
  };
}

const getCloudinaryConfig = () => ({
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "",
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "rodial_cvs",
});

/**
 * Sube un archivo a Cloudinary con detección de malware y retorna la URL segura.
 * Valida que el archivo sea PDF real (magic bytes + extensión) antes de subir.
 * @param file - Archivo PDF a subir
 * @returns Promise con la URL segura del archivo
 */
export const uploadFile = async (file: File): Promise<string> => {
  const validation = await validatePdfFile(file);
  if (!validation.valid) {
    throw new Error(validation.reason ?? "Tipo de archivo no permitido.");
  }

  const { cloudName, uploadPreset } = getCloudinaryConfig();
  if (!cloudName || !uploadPreset) {
    throw new Error("Configuración de Cloudinary no disponible.");
  }

  // Crear FormData con el archivo y configuración de seguridad
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("resource_type", "raw");
  // Activar detección de malware con Perception Point
  formData.append("malware_detection", "perception_point");

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const responseData = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorData = responseData as CloudinaryErrorResponse;
      throw new Error(
        errorData.error?.message || `Error al subir el archivo: ${response.statusText}`
      );
    }

    const data: CloudinaryUploadResponse = responseData;

    // Verificar si el archivo fue rechazado por malware o moderación
    if (data.moderation && data.moderation.length > 0) {
      const moderationResult = data.moderation[0];
      if (moderationResult.status === "rejected" || moderationResult.response?.action === "reject") {
        throw new Error(
          `El archivo fue rechazado por seguridad. Razón: ${moderationResult.response?.label || "Contenido no permitido"}`
        );
      }
    }

    if (!data.secure_url) {
      throw new Error("La respuesta de Cloudinary no incluye la URL del archivo.");
    }

    return data.secure_url;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Error desconocido al subir el archivo a Cloudinary.");
  }
};

