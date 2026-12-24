/**
 * Textos legales base, en español e inglés.
 * 👉 Revisalos con tu asesor legal antes de publicar
 * (Ley 25.326 de Protección de Datos Personales en Argentina y RGPD si atendés España).
 */
import { site } from "./config";
import type { Locale } from "./types";

export type LegalKind = "privacy" | "cookies";

export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  sections: ReadonlyArray<{ heading: string; body: ReadonlyArray<string> }>;
};

const email = site.email;

export const legalDocs: Record<Locale, Record<LegalKind, LegalDoc>> = {
  es: {
    privacy: {
      title: "Política de privacidad",
      description: "Cómo Cimbra Studio recopila, usa y protege los datos que nos dejás en este sitio.",
      updated: "Diciembre de 2026",
      sections: [
        {
          heading: "Qué datos recopilamos",
          body: [
            "El formulario de este sitio no guarda datos: arma un mensaje y lo abre en tu WhatsApp para que lo envíes vos. Recibimos lo que decidas mandarnos por WhatsApp, email o teléfono.",
            "Solo usamos esos datos para responder tu consulta y, si avanzamos, para gestionar el proyecto.",
          ],
        },
        {
          heading: "Con quién los compartimos",
          body: [
            "No vendemos ni cedemos tus datos. Solo los procesan los servicios que usamos para comunicarnos (WhatsApp y email), alojar el sitio y medir visitas (Google Analytics), según sus propias políticas.",
          ],
        },
        {
          heading: "Tus derechos",
          body: [
            `Podés pedirnos acceso, rectificación o eliminación de tus datos en cualquier momento escribiendo a ${email}.`,
            "En Argentina, la Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326.",
          ],
        },
      ],
    },
    cookies: {
      title: "Política de cookies",
      description: "Qué cookies usa el sitio de Cimbra Studio y cómo podés gestionarlas.",
      updated: "Diciembre de 2026",
      sections: [
        {
          heading: "Qué son las cookies",
          body: ["Son pequeños archivos que el navegador guarda para recordar información entre visitas."],
        },
        {
          heading: "Qué cookies usamos",
          body: [
            "Este sitio no usa cookies de publicidad. Usamos Google Analytics, que guarda cookies analíticas para entender de forma agregada cómo se navega el sitio.",
          ],
        },
        {
          heading: "Cómo gestionarlas",
          body: [
            "Podés bloquear o borrar las cookies desde la configuración de tu navegador. El sitio va a seguir funcionando normalmente.",
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      title: "Privacy policy",
      description: "How Cimbra Studio collects, uses and protects the information you share on this site.",
      updated: "December 2026",
      sections: [
        {
          heading: "What data we collect",
          body: [
            "The form on this site stores nothing: it writes a message and opens it in your WhatsApp for you to send. We receive whatever you choose to send us by WhatsApp, email or phone.",
            "We only use this information to reply to your inquiry and, if we work together, to manage the project.",
          ],
        },
        {
          heading: "Who we share it with",
          body: [
            "We never sell or hand over your data. It is only processed by the services we use to communicate (WhatsApp and email), host the site and measure visits (Google Analytics), under their own policies.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            `You can ask us to access, correct or delete your data at any time by writing to ${email}.`,
            "In Argentina, the Agency for Access to Public Information oversees compliance with Law 25,326 on personal data protection.",
          ],
        },
      ],
    },
    cookies: {
      title: "Cookie policy",
      description: "Which cookies the Cimbra Studio website uses and how you can manage them.",
      updated: "December 2026",
      sections: [
        {
          heading: "What cookies are",
          body: ["Small files your browser stores to remember information between visits."],
        },
        {
          heading: "Which cookies we use",
          body: [
            "This site uses no advertising cookies. We use Google Analytics, which sets analytics cookies to understand, in aggregate, how people browse the site.",
          ],
        },
        {
          heading: "How to manage them",
          body: ["You can block or delete cookies in your browser settings. The site will keep working normally."],
        },
      ],
    },
  },
};
