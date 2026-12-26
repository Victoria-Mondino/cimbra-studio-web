/** Datos que no cambian con el idioma: nombre, URL, contacto y proyectos. */
export const site = {
  name: "Cimbra Studio",
  // Si conectás un dominio propio, cambialo acá o con la variable NEXT_PUBLIC_SITE_URL
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cimbra-studio-ten.vercel.app").replace(/\/$/, ""),
  email: "vicki.mondino@hotmail.com",
  phone: "+54 9 3491 43-8819",
  phoneHref: "tel:+5493491438819",
  whatsapp: "5493491438819",
  city: "Ceres",
  region: "Santa Fe",
  country: "AR",
  /** Perfiles propios: agregalos acá y aparecen en el pie y en los datos para Google.
   *  Ejemplo: { label: "Instagram", href: "https://www.instagram.com/tu-usuario" } */
  socials: [] as ReadonlyArray<{ label: string; href: string }>,
} as const;

/** Link de WhatsApp con el mensaje ya escrito */
export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type ProjectId = "namy" | "cabanas" | "hierro" | "serena" | "belleza" | "clinica";

/** Proyectos publicados. `color` es el fondo del arco en la portada. */
export const projects: Record<ProjectId, { name: string; url: string; color: string }> = {
  namy: { name: "Ñamy", url: "https://namy-ecommerce.vercel.app", color: "#f3b6d3" },
  cabanas: { name: "Cabañas Altas Cumbres", url: "https://cabanas-altas-cumbres.vercel.app", color: "#c99a55" },
  hierro: { name: "Hierro", url: "https://hierro-web.vercel.app", color: "#8a3d1c" },
  serena: { name: "Serena Ciudadana", url: "https://serenaciudadana.vercel.app", color: "#2f6fd0" },
  belleza: { name: "Bella Studio", url: "https://turnos-belleza.vercel.app", color: "#b85a72" },
  clinica: { name: "Clínica Dental Aurora", url: "https://clinica-dental-turnos.vercel.app", color: "#2f5246" },
};

/** Al renovar las capturas, subí este número y nombrá los archivos igual: así nadie ve las viejas guardadas en su navegador. */
const CAPTURAS = 2;
export const shot = (id: ProjectId, kind: "escritorio" | "celular") => `/img/trabajos/${id}-${kind}-${CAPTURAS}.webp`;
