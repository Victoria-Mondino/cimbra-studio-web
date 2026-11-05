"use server";

import { getDictionary, locales, type Locale } from "@/content";
import { createContactSchema, type ContactResult } from "@/lib/contact-schema";

/**
 * Server Action de ejemplo para el formulario de contacto.
 * Valida de nuevo en el servidor con el MISMO esquema Zod del cliente,
 * y responde en el idioma de la página desde la que se envió.
 *
 * 👉 Para enviar el email de verdad, integrá tu proveedor acá, por ejemplo:
 *    - Resend:   await resend.emails.send({ from, to, subject, html })
 *    - Nodemailer (SMTP), SendGrid, Postmark, o un webhook a tu CRM.
 *    Guardá las claves en variables de entorno (.env.local / Vercel → Settings → Environment Variables).
 */
export async function sendContact(data: unknown, locale: Locale = "es"): Promise<ContactResult> {
  const m = getDictionary(locales.includes(locale) ? locale : "es").contactSection.messages;
  const parsed = createContactSchema(m).safeParse(data);

  if (!parsed.success) {
    return { ok: false, message: m.invalid, fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { empresa_web, ...lead } = parsed.data;

  // Honeypot completado = bot. Respondemos "ok" para no darle pistas.
  if (empresa_web) {
    return { ok: true, message: m.sent };
  }

  try {
    // Simulación de envío: reemplazar por la integración real
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.info("[contacto] Nueva consulta:", { ...lead, idioma: locale, recibido: new Date().toISOString() });
    return { ok: true, message: m.sent };
  } catch (error) {
    console.error("[contacto] Error al enviar:", error);
    return { ok: false, message: m.sendError };
  }
}
