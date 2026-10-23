/**
 * Textos legales base. 👉 Revisalos con tu asesor legal antes de publicar
 * (Ley 25.326 de Protección de Datos Personales en Argentina y RGPD si atendés España).
 */
export type LegalDoc = {
  slug: "privacidad" | "cookies";
  title: string;
  description: string;
  updated: string;
  sections: ReadonlyArray<{ heading: string; body: ReadonlyArray<string> }>;
};

export const legalDocs: Record<LegalDoc["slug"], LegalDoc> = {
  privacidad: {
    slug: "privacidad",
    title: "Política de privacidad",
    description: "Cómo Cimbra Studio recopila, usa y protege los datos que nos dejás en este sitio.",
    updated: "Octubre de 2026",
    sections: [
      {
        heading: "Qué datos recopilamos",
        body: [
          "Cuando completás el formulario de contacto guardamos tu nombre, WhatsApp, email, la URL de tu sitio (si la compartís) y tu mensaje.",
          "Solo usamos esos datos para responder tu consulta y, si avanzamos, para gestionar el proyecto.",
        ],
      },
      {
        heading: "Con quién los compartimos",
        body: [
          "No vendemos ni cedemos tus datos. Solo los procesan los servicios que usamos para recibir emails y alojar el sitio, con sus propias garantías de seguridad.",
        ],
      },
      {
        heading: "Tus derechos",
        body: [
          "Podés pedirnos acceso, rectificación o eliminación de tus datos en cualquier momento escribiendo a vicki.mondino@hotmail.com.",
          "En Argentina, la Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326.",
        ],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Política de cookies",
    description: "Qué cookies usa el sitio de Cimbra Studio y cómo podés gestionarlas.",
    updated: "Octubre de 2026",
    sections: [
      {
        heading: "Qué son las cookies",
        body: [
          "Son pequeños archivos que el navegador guarda para recordar información entre visitas.",
        ],
      },
      {
        heading: "Qué cookies usamos",
        body: [
          "Este sitio no usa cookies propias de publicidad. Si activás herramientas de medición (por ejemplo, Google Analytics), se usan cookies analíticas para entender cómo se navega el sitio de forma agregada.",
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
};
