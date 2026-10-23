import { z } from "zod";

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
 * Esquema del formulario de contacto.
 * Se usa en el cliente (React Hook Form) y en el servidor (Server Action):
 * nunca confiamos solo en la validación del navegador.
 */
export const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "Contanos tu nombre (mínimo 2 letras).")
    .max(80, "El nombre es demasiado largo."),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,20}$/, "Ingresá un WhatsApp válido, por ejemplo +54 9 11 5555 0000."),
  email: z.string().trim().pipe(z.email("Ingresá un email válido, por ejemplo vos@tuempresa.com.")),
  sitio: z
    .string()
    .trim()
    .max(200, "La URL es demasiado larga.")
    .refine((v) => v === "" || isValidUrl(v), "Ingresá una URL válida, por ejemplo tusitio.com."),
  mensaje: z
    .string()
    .trim()
    .min(10, "Contanos un poco más (mínimo 10 caracteres).")
    .max(2000, "El mensaje no puede superar los 2000 caracteres."),
  /** Honeypot anti-spam: los humanos no lo ven ni lo completan */
  empresa_web: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

/** Respuesta tipada de la Server Action */
export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>> };
