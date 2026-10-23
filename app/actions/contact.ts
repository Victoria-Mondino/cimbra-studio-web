"use server";

import { contactSchema, type ContactResult } from "@/lib/contact-schema";

/**
 * Server Action de ejemplo para el formulario de contacto.
 * Valida de nuevo en el servidor con el MISMO esquema Zod del cliente.
 *
 * 👉 Para enviar el email de verdad, integrá tu proveedor acá, por ejemplo:
 *    - Resend:   await resend.emails.send({ from, to, subject, html })
 *    - Nodemailer (SMTP), SendGrid, Postmark, o un webhook a tu CRM.
 *    Guardá las claves en variables de entorno (.env.local / Vercel → Settings → Environment Variables).
 */
export async function sendContact(data: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(data);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Revisá los campos marcados.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { empresa_web, ...lead } = parsed.data;

  // Honeypot completado = bot. Respondemos "ok" para no darle pistas.
  if (empresa_web) {
    return { ok: true, message: "Recibido." };
  }

  try {
    // Simulación de envío: reemplazar por la integración real
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.info("[contacto] Nueva consulta:", {
      ...lead,
      recibido: new Date().toISOString(),
    });
    return { ok: true, message: "Consulta enviada." };
  } catch (error) {
    console.error("[contacto] Error al enviar:", error);
    return { ok: false, message: "No pudimos enviar tu consulta. Probá de nuevo en unos minutos." };
  }
}
