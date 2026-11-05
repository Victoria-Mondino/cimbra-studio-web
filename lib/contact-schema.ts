import { z } from "zod";
import type { ContactMessages } from "@/content/types";

/** Acepta "tusitio.com" o "https://tusitio.com". */
function isValidUrl(value: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return url.hostname.includes(".");
  } catch {
    return false;
  }
}

/**
 * Esquema del formulario de contacto, con los mensajes de error del idioma de la página.
 * Se usa en el cliente (React Hook Form) y en el servidor (Server Action):
 * nunca confiamos solo en la validación del navegador.
 */
export function createContactSchema(m: ContactMessages) {
  return z.object({
    nombre: z.string().trim().min(2, m.nombreMin).max(80, m.nombreMax),
    whatsapp: z
      .string()
      .trim()
      .regex(/^\+?[\d\s()-]{8,20}$/, m.whatsapp),
    email: z.string().trim().pipe(z.email(m.email)),
    sitio: z
      .string()
      .trim()
      .max(200, m.sitioMax)
      .refine((v) => v === "" || isValidUrl(v), m.sitio),
    mensaje: z.string().trim().min(10, m.mensajeMin).max(2000, m.mensajeMax),
    /** Honeypot anti-spam: los humanos no lo ven ni lo completan */
    empresa_web: z.string().max(0).optional(),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;

/** Respuesta tipada de la Server Action */
export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>> };
