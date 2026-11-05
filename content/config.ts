/**
 * Datos que NO cambian con el idioma: nombre, URL, contacto, redes y archivos de imagen/video.
 * Los textos de cada idioma están en /content/es.ts y /content/en.ts.
 */

export const site = {
  name: "Cimbra Studio",
  legalName: "Cimbra Studio",
  // URL pública actual. Si conectás un dominio propio, cambiala acá o con la variable NEXT_PUBLIC_SITE_URL
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cimbra-studio-ten.vercel.app").replace(/\/$/, ""),
  contact: {
    email: "vicki.mondino@hotmail.com",
    phone: "+54 9 3491 43-8819",
    phoneHref: "tel:+5493491438819",
    whatsappHref: "https://wa.me/5493491438819",
    city: "Ceres",
    region: "Santa Fe",
    country: "AR",
  },
  socials: [
    // 👉 REEMPLAZAR: perfiles reales
    { label: "LinkedIn", href: "https://www.linkedin.com/company/cimbra-studio" },
    { label: "Instagram", href: "https://www.instagram.com/cimbra.studio" },
    { label: "Behance", href: "https://www.behance.net/cimbrastudio" },
  ],
  foundingYear: 2017,
} as const;

export type MediaAsset = {
  /** Video WebM (más liviano, Chrome/Firefox/Edge) */
  webm: string;
  /** Video MP4 (Safari/iOS) */
  mp4: string;
  /** Imagen que se ve antes de que cargue el video y si el video falla */
  poster: string;
};

export type ImageFile = { src: string; width: number; height: number };

/**
 * 👉 Para cambiar los visuales, reemplazá los archivos de /public/img y /public/video
 * con estos mismos nombres (o cambiá las rutas acá). Los textos alternativos están en cada idioma.
 */
export const media = {
  hero: {
    webm: "/video/hero-forma-3d.webm",
    mp4: "/video/hero-forma-3d.mp4",
    poster: "/img/hero-forma-3d.webp",
  } satisfies MediaAsset,
  servicios: { src: "/img/servicios-escultura.webp", width: 800, height: 877 } satisfies ImageFile,
  proceso: { src: "/img/proceso-niebla.webp", width: 500, height: 402 } satisfies ImageFile,
  // 👉 Cuando tengas la foto grupal real, reemplazá este archivo (ideal 1600×1280)
  team: { src: "/img/equipo-estudio.webp", width: 500, height: 405 } satisfies ImageFile,
};
