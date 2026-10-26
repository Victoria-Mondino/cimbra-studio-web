/**
 * ==========================================================
 *  CONTENIDO DEL SITIO — Cimbra Studio
 * ==========================================================
 * Todos los textos viven acá. Editá este archivo para cambiar
 * copys, servicios, casos, testimonios o preguntas frecuentes
 * sin tocar los componentes.
 *
 * Títulos con acento: se escriben como arrays de segmentos.
 * Los segmentos con `accent: true` se pintan en magenta.
 */

import type { LucideIcon } from "lucide-react";
import { Database, Gauge, LayoutTemplate, MapPin, SearchCheck, ShoppingBag } from "lucide-react";

/* ---------------------------------- Tipos --------------------------------- */

export type TitleSegment = { text: string; accent?: boolean };
export type RichTitle = ReadonlyArray<TitleSegment>;

/** Links con "/#seccion" para que funcionen también desde las páginas legales */
export type NavItem = { label: string; href: `/#${string}` };

export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Nombre del servicio para el schema (más descriptivo que el título) */
  schemaName: string;
  isNew?: boolean;
};

export type CaseStudy = {
  id: string;
  client: string;
  sector: string;
  location: string;
  service: string;
  metric: string;
  metricLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export type PortfolioItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
};

export type Stat = {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverables: ReadonlyArray<string>;
};

export type Faq = { id: string; question: string; answer: string };

export type MediaAsset = {
  /** Video WebM (más liviano, Chrome/Firefox/Edge) */
  webm: string;
  /** Video MP4 (Safari/iOS) */
  mp4: string;
  /** Imagen que se ve antes de que cargue el video y si el video falla */
  poster: string;
};

/* ------------------------------ Datos generales ---------------------------- */

/**
 * Slogan — 3 opciones propuestas:
 *  1. "Construimos sitios WordPress que Google encuentra."   ← elegida: dice qué hacemos y qué resultado das
 *  2. "Tu WordPress, bien construido y arriba en Google."
 *  3. "Estructura sólida. Posiciones que se sostienen."
 */
export const site = {
  name: "Cimbra Studio",
  legalName: "Cimbra Studio",
  slogan: "Construimos sitios WordPress que Google encuentra.",
  // 👉 REEMPLAZAR: dominio definitivo (también podés usar la variable NEXT_PUBLIC_SITE_URL)
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cimbrastudio.com").replace(/\/$/, ""),
  locale: "es_AR",
  lang: "es-AR",
  seo: {
    // ≤ 60 caracteres
    title: "Desarrollo web WordPress y SEO | Cimbra Studio",
    // ≤ 155 caracteres
    description:
      "Agencia de desarrollo web WordPress y SEO técnico. Sitios rápidos con Elementor, tiendas WooCommerce y posicionamiento web que genera consultas.",
    keywords: [
      "desarrollo web WordPress",
      "agencia SEO",
      "posicionamiento web",
      "diseño web con Elementor",
      "tienda WooCommerce",
      "SEO técnico",
      "SEO local",
      "optimización de velocidad WordPress",
    ],
  },
  contact: {
    // 👉 REEMPLAZAR: datos de contacto reales
    email: "vicki.mondino@hotmail.com",
    phone: "+54 9 3491 43-8819",
    phoneHref: "tel:+5493491438819",
    whatsappHref: "https://wa.me/5493491438819",
    city: "Ceres",
    region: "Santa Fe",
    country: "AR",
    hours: "Lunes a viernes de 9 a 18 h (ART)",
  },
  socials: [
    // 👉 REEMPLAZAR: perfiles reales
    { label: "LinkedIn", href: "https://www.linkedin.com/company/cimbra-studio" },
    { label: "Instagram", href: "https://www.instagram.com/cimbra.studio" },
    { label: "Behance", href: "https://www.behance.net/cimbrastudio" },
  ],
  areaServed: ["Argentina", "Latinoamérica", "España"],
  foundingYear: 2017,
} as const;

export const nav: ReadonlyArray<NavItem> = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Casos", href: "/#casos" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Nosotros", href: "/#equipo" },
  { label: "Contacto", href: "/#contacto" },
];

export const headerCta = { label: "Pedí tu auditoría", href: "/#contacto" } as const;

/* ---------------------------------- Media --------------------------------- */
/**
 * 👉 Para cambiar los visuales, reemplazá los archivos de /public/img y /public/video
 * con estos mismos nombres (o cambiá las rutas acá).
 * Video recomendado: 1280×720, 8–12 s en loop, sin audio, < 2 MB por archivo.
 */
export type ImageAsset = { src: string; alt: string; width: number; height: number };

export const media = {
  /** Loop del hero (forma 3D curva) + poster que se ve mientras carga */
  hero: {
    webm: "/video/hero-forma-3d.webm",
    mp4: "/video/hero-forma-3d.mp4",
    poster: "/img/hero-forma-3d.webp",
  } satisfies MediaAsset,
  /** Render vertical al costado de los servicios */
  servicios: {
    src: "/img/servicios-escultura.webp",
    alt: "Escultura de piezas oscuras apiladas sobre un paisaje verde, símbolo de una estructura sólida",
    width: 800,
    height: 877,
  } satisfies ImageAsset,
  /** Imagen circular de la sección Proceso */
  proceso: {
    src: "/img/proceso-niebla.webp",
    alt: "Persona frente a una puerta de luz entre la niebla, el camino de la auditoría al resultado",
    width: 500,
    height: 402,
  } satisfies ImageAsset,
};

/* ---------------------------------- Hero ---------------------------------- */

export const hero = {
  eyebrow: "Agencia de desarrollo web WordPress y SEO",
  // Único H1 de la página, con la keyword principal
  title: [
    { text: "Desarrollo web en" },
    { text: "WordPress", accent: true },
    { text: "y SEO para que tu negocio aparezca en" },
    { text: "Google", accent: true },
  ] satisfies RichTitle,
  description:
    "Diseñamos y desarrollamos sitios WordPress rápidos, fáciles de editar y pensados para posicionar. Construimos la estructura, la optimizamos y la sostenemos arriba en Google con resultados que se miden.",
  primaryCta: { label: "Pedí tu auditoría gratis", href: "/#contacto" },
  secondaryCta: { label: "Ver casos", href: "/#casos" },
  featuredCase: {
    label: "Caso destacado",
    client: "Inmobiliaria Norte",
    metric: "+180%",
    metricLabel: "tráfico orgánico en 8 meses",
    href: "#casos",
  },
  socialProof: {
    value: "+40",
    label: "sitios WordPress publicados",
    // Iniciales de clientes para los avatares (sin fotos con copyright)
    avatars: ["IN", "OS", "VA", "ER"],
  },
  scrollHint: "Deslizá",
} as const;

/* -------------------------------- Servicios ------------------------------- */

export const servicesSection = {
  id: "servicios",
  eyebrow: "Servicios",
  title: [
    { text: "Todo lo que tu" },
    { text: "WordPress", accent: true },
    { text: "necesita para" },
    { text: "posicionar", accent: true },
  ] satisfies RichTitle,
  aside: {
    text: "Un mismo equipo diseña, desarrolla y posiciona. Sin intermediarios ni sitios lindos que nadie encuentra.",
    cta: { label: "Contanos tu proyecto", href: "/#contacto" },
  },
};

export const services: ReadonlyArray<Service> = [
  {
    id: "desarrollo-wordpress",
    number: "01",
    title: "Desarrollo web a medida en WordPress",
    description:
      "Diseño web con Elementor, código limpio y un panel que vas a poder editar sin depender de nadie.",
    icon: LayoutTemplate,
    schemaName: "Desarrollo web a medida en WordPress y Elementor",
  },
  {
    id: "sitios-dinamicos-jetengine",
    number: "02",
    title: "Sitios dinámicos con JetEngine",
    description:
      "Catálogos, directorios e inmobiliarias con filtros, campos personalizados y contenido que se actualiza solo.",
    icon: Database,
    schemaName: "Sitios dinámicos en WordPress con JetEngine",
    isNew: true,
  },
  {
    id: "tiendas-woocommerce",
    number: "03",
    title: "Tiendas online con WooCommerce",
    description:
      "Tu tienda WooCommerce rápida, con pagos y envíos locales, y fichas de producto preparadas para vender desde Google.",
    icon: ShoppingBag,
    schemaName: "Desarrollo de tiendas online con WooCommerce",
  },
  {
    id: "seo-tecnico",
    number: "04",
    title: "SEO técnico y auditorías",
    description:
      "Rastreo, indexación, arquitectura y datos estructurados. Detectamos qué frena tu posicionamiento web y lo resolvemos.",
    icon: SearchCheck,
    schemaName: "SEO técnico y auditorías SEO",
  },
  {
    id: "seo-local",
    number: "05",
    title: "SEO local y Google Business Profile",
    description:
      "Aparecé en el mapa cuando te buscan cerca: perfil optimizado, reseñas y páginas locales que convierten.",
    icon: MapPin,
    schemaName: "SEO local y optimización de Google Business Profile",
  },
  {
    id: "velocidad-mantenimiento",
    number: "06",
    title: "Velocidad, mantenimiento y migraciones",
    description:
      "Optimización de velocidad WordPress, Core Web Vitals, seguridad y migraciones sin perder posiciones.",
    icon: Gauge,
    schemaName: "Optimización de velocidad WordPress, mantenimiento, seguridad y migraciones",
  },
];

/* ---------------------------------- Casos --------------------------------- */
// 👉 REEMPLAZAR: casos reales (estos son ejemplos ilustrativos)

export const casesSection = {
  id: "casos",
  eyebrow: "Casos de éxito",
  title: [
    { text: "Resultados que se" },
    { text: "miden", accent: true },
    { text: "en Google" },
  ] satisfies RichTitle,
  description: "Proyectos WordPress donde el diseño, la velocidad y el SEO técnico trabajaron juntos.",
  prevLabel: "Caso anterior",
  nextLabel: "Caso siguiente",
};

export const cases: ReadonlyArray<CaseStudy> = [
  {
    id: "inmobiliaria-norte",
    client: "Inmobiliaria Norte",
    sector: "Inmobiliaria",
    location: "Córdoba, Argentina",
    service: "Sitio dinámico con JetEngine + SEO",
    metric: "+180%",
    metricLabel: "tráfico orgánico",
    summary:
      "Rediseñamos el portal con fichas de propiedades dinámicas y una arquitectura por barrio que hoy capta consultas todos los días.",
    image: "/img/casos/inmobiliaria-norte.webp",
    imageAlt: "Forma 3D curva en degradé naranja y violeta sobre fondo negro",
  },
  {
    id: "odontologia-sur",
    client: "Odontología Sur",
    sector: "Salud",
    location: "Rosario, Argentina",
    service: "Optimización de velocidad WordPress",
    metric: "4,2 s → 1,1 s",
    metricLabel: "LCP en mobile",
    summary:
      "Limpiamos plugins, optimizamos imágenes y caché, y pasamos los Core Web Vitals en verde sin rehacer el diseño.",
    image: "/img/casos/odontologia-sur.webp",
    imageAlt: "Cintas de luz de colores cruzando una sala gris con una persona en movimiento",
  },
  {
    id: "vinoteca-andes",
    client: "Vinoteca Andes",
    sector: "E-commerce",
    location: "Mendoza, Argentina",
    service: "Tienda WooCommerce + SEO técnico",
    metric: "Top 3",
    metricLabel: "en 25 palabras clave",
    summary:
      "Tienda WooCommerce nueva con categorías pensadas para búsquedas reales y fichas que posicionan por varietal y bodega.",
    image: "/img/casos/vinoteca-andes.webp",
    imageAlt: "Escultura de piezas apiladas sobre rocas oscuras y colinas verdes",
  },
  {
    id: "estudio-rivas",
    client: "Estudio Contable Rivas",
    sector: "Servicios profesionales",
    location: "Madrid, España",
    service: "Migración a WordPress",
    metric: "0",
    metricLabel: "posiciones perdidas en la migración",
    summary:
      "Migración sin perder posiciones: mapa de redirecciones 301, control de indexación y seguimiento semanal en Search Console.",
    image: "/img/casos/estudio-rivas.webp",
    imageAlt: "Persona frente a una puerta de luz naranja en medio de la niebla",
  },
  {
    id: "veterinaria-patitas",
    client: "Veterinaria Patitas",
    sector: "Comercio local",
    location: "La Plata, Argentina",
    service: "SEO local y Google Business Profile",
    metric: "x3",
    metricLabel: "llamadas desde Google Maps",
    summary:
      "Optimizamos el perfil de Google Business, sumamos páginas por servicio y una estrategia de reseñas que se sostiene.",
    image: "/img/casos/veterinaria-patitas.webp",
    imageAlt: "Forma 3D curva en degradé rosa y violeta sobre fondo negro",
  },
];

/* -------------------------------- Portfolio ------------------------------- */
// Proyectos reales y publicados. Las imágenes son capturas en /public/img/portfolio.

export const portfolioSection = {
  id: "portfolio",
  eyebrow: "Portfolio",
  title: [{ text: "Proyectos que ya están" }, { text: "online", accent: true }] satisfies RichTitle,
  description: "Tiendas, sitios y sistemas de turnos que diseñamos y desarrollamos. Entrá y probalos.",
  linkLabel: "Ver sitio",
};

export const portfolio: ReadonlyArray<PortfolioItem> = [
  {
    id: "namy",
    name: "Ñamy",
    category: "Tienda online",
    description:
      "E-commerce de alimento natural para mascotas: catálogo con filtros por edad, carrito, promociones y una identidad cálida que invita a comprar.",
    url: "https://namy-ecommerce.vercel.app",
    image: "/img/portfolio/namy.webp",
    imageAlt: "Captura de la tienda online Ñamy con un bulldog francés en la portada",
  },
  {
    id: "cabanas-altas-cumbres",
    name: "Cabañas Altas Cumbres",
    category: "Turismo · Sitio web",
    description:
      "Sitio para un complejo de cabañas en las Sierras de Córdoba: fotos a pantalla completa, ficha de cada cabaña, galería, ubicación y actividades.",
    url: "https://cabanas-altas-cumbres.vercel.app",
    image: "/img/portfolio/cabanas.webp",
    imageAlt: "Captura del sitio de Cabañas Altas Cumbres con montañas nevadas de fondo",
  },
  {
    id: "bella-studio",
    name: "Bella Studio",
    category: "Sistema de turnos",
    description:
      "App de reservas para un estudio de belleza: cada clienta elige el servicio, ve duración y precio, y saca turno desde el celular.",
    url: "https://turnos-belleza.vercel.app",
    image: "/img/portfolio/belleza.webp",
    imageAlt: "Captura en celular del sistema de reservas de Bella Studio con servicios de pestañas",
  },
  {
    id: "clinica-aurora",
    name: "Clínica Dental Aurora",
    category: "Sistema de turnos",
    description:
      "Turnos online para una clínica odontológica: reservar en menos de un minuto, consultar el turno ya sacado y acceso privado para la clínica.",
    url: "https://clinica-dental-turnos.vercel.app",
    image: "/img/portfolio/clinica.webp",
    imageAlt: "Captura en celular de la pantalla de turnos de Clínica Dental Aurora",
  },
];

/* ------------------------------- Testimonios ------------------------------ */
// 👉 REEMPLAZAR: testimonios reales con permiso de tus clientes

export const testimonialsSection = {
  id: "testimonios",
  eyebrow: "Testimonios",
  title: [{ text: "Lo que dicen nuestros" }, { text: "clientes", accent: true }] satisfies RichTitle,
  hint: "Seguí bajando para ver más",
};

export const testimonials: ReadonlyArray<Testimonial> = [
  {
    id: "t1",
    quote:
      "Antes nos llegaban consultas solo por recomendación. Con el sitio nuevo y el trabajo de SEO, hoy Google es nuestro principal canal de clientes.",
    name: "Mariana López",
    role: "Directora comercial",
    company: "Inmobiliaria Norte",
    location: "Córdoba",
  },
  {
    id: "t2",
    quote:
      "Nuestro WordPress tardaba una eternidad en cargar. Lo dejaron volando y sin tocar el diseño que tanto nos gustaba.",
    name: "Dr. Javier Ferreyra",
    role: "Socio fundador",
    company: "Odontología Sur",
    location: "Rosario",
  },
  {
    id: "t3",
    quote:
      "La tienda WooCommerce quedó impecable y la podemos manejar nosotros. Las ventas orgánicas crecieron mes a mes.",
    name: "Lucía Benítez",
    role: "Dueña",
    company: "Vinoteca Andes",
    location: "Mendoza",
  },
  {
    id: "t4",
    quote:
      "Teníamos pánico de migrar y perder lo que habíamos ganado en Google. No perdimos ni una posición y el sitio es otro.",
    name: "Pablo Rivas",
    role: "Socio director",
    company: "Estudio Contable Rivas",
    location: "Madrid",
  },
  {
    id: "t5",
    quote:
      "Explican todo claro, sin humo. Cada mes sabemos qué se hizo y qué resultados trajo. Eso no lo habíamos tenido nunca.",
    name: "Carolina Méndez",
    role: "Responsable de marketing",
    company: "Veterinaria Patitas",
    location: "La Plata",
  },
  {
    id: "t6",
    quote:
      "Nos armaron un directorio con JetEngine que actualizamos en minutos. Lo que antes era una planilla hoy posiciona solo.",
    name: "Tomás Aguirre",
    role: "Coordinador",
    company: "Red de Oficios del Sur",
    location: "Bahía Blanca",
  },
];

/* ---------------------------------- Equipo -------------------------------- */

export const teamSection = {
  id: "equipo",
  eyebrow: "Nosotros",
  title: [
    { text: "El equipo detrás de los" },
    { text: "resultados", accent: true },
  ] satisfies RichTitle,
  description:
    "Somos desarrolladores WordPress, especialistas en SEO técnico y diseñadores que trabajan en la misma mesa. Como la cimbra que sostiene una obra mientras se construye, acompañamos cada sitio hasta que se sostiene solo arriba en Google.",
  // 👉 Cuando tengas la foto grupal real, reemplazá /public/img/equipo-estudio.webp (ideal 1600×1280)
  photo: {
    src: "/img/equipo-estudio.webp",
    alt: "Persona caminando junto a cintas de luz de colores en una sala gris",
    width: 500,
    height: 405,
  },
};

export const stats: ReadonlyArray<Stat> = [
  { id: "anios", value: 8, prefix: "+", label: "años de experiencia en WordPress" },
  { id: "sitios", value: 40, prefix: "+", label: "sitios WordPress entregados" },
  { id: "keywords", value: 320, prefix: "+", label: "keywords en el top 3 de Google" },
  { id: "pagespeed", value: 94, suffix: "/100", label: "puntaje promedio en PageSpeed" },
];

/* --------------------------------- Proceso -------------------------------- */

export const processSection = {
  id: "proceso",
  eyebrow: "Proceso",
  title: [
    { text: "Un método" },
    { text: "claro", accent: true },
    { text: "de la auditoría al top 3" },
  ] satisfies RichTitle,
  description:
    "Cuatro etapas, entregables concretos y reportes que se entienden. Siempre sabés en qué estamos y por qué.",
};

export const processSteps: ReadonlyArray<ProcessStep> = [
  {
    id: "auditoria",
    number: "01",
    title: "Auditoría",
    duration: "Semana 1",
    description:
      "Analizamos tu sitio actual, tu competencia y cómo te buscan tus clientes. Detectamos errores técnicos y oportunidades rápidas.",
    deliverables: ["Informe SEO técnico", "Análisis de palabras clave", "Diagnóstico de velocidad"],
  },
  {
    id: "estrategia",
    number: "02",
    title: "Estrategia",
    duration: "Semana 2",
    description:
      "Definimos la arquitectura del sitio, las páginas que tienen que existir y los objetivos medibles de tráfico y consultas.",
    deliverables: ["Mapa del sitio", "Plan de contenidos", "Objetivos y KPIs"],
  },
  {
    id: "desarrollo",
    number: "03",
    title: "Desarrollo en WordPress",
    duration: "Semanas 3 a 6",
    description:
      "Diseñamos y desarrollamos en WordPress con Elementor o JetEngine, con foco en velocidad, accesibilidad y SEO desde la base.",
    deliverables: ["Diseño UI", "Sitio en staging", "Capacitación para editarlo"],
  },
  {
    id: "seo-medicion",
    number: "04",
    title: "SEO y medición",
    duration: "Mes a mes",
    description:
      "Publicamos, configuramos Search Console y Analytics, y trabajamos el posicionamiento con reportes mensuales claros.",
    deliverables: ["Reporte mensual", "Seguimiento de posiciones", "Mejoras continuas"],
  },
];

/* ----------------------------------- FAQ ---------------------------------- */

export const faqSection = {
  id: "faq",
  eyebrow: "Preguntas frecuentes",
  title: [{ text: "Lo que siempre nos" }, { text: "preguntan", accent: true }] satisfies RichTitle,
  aside: {
    text: "¿Tenés otra duda? Escribinos y te respondemos en el día.",
    cta: { label: "Hablemos", href: "/#contacto" },
  },
};

export const faqs: ReadonlyArray<Faq> = [
  {
    id: "faq-tiempo-seo",
    question: "¿Cuánto tarda el SEO en dar resultados?",
    answer:
      "Las mejoras técnicas suelen notarse entre las 4 y 8 semanas. El crecimiento sostenido de tráfico orgánico se ve, en general, entre los 3 y 6 meses, según la competencia de tu rubro y el estado inicial del sitio. Desde el primer mes te mostramos avances concretos en un reporte.",
  },
  {
    id: "faq-elementor-lento",
    question: "¿Elementor hace lento mi sitio?",
    answer:
      "No, si está bien construido. La lentitud suele venir de plantillas pesadas, demasiados plugins o imágenes sin optimizar. Trabajamos con Elementor de forma liviana, con caché, carga diferida y buenas prácticas para que pase los Core Web Vitals.",
  },
  {
    id: "faq-migracion",
    question: "¿Me migran el sitio sin perder posiciones?",
    answer:
      "Sí. Hacemos un inventario de todas tus URLs, armamos el mapa de redirecciones 301, cuidamos títulos, contenidos y datos estructurados, y monitoreamos Search Console durante las semanas siguientes a la migración.",
  },
  {
    id: "faq-editar",
    question: "¿Puedo editar mi web yo mismo?",
    answer:
      "Sí. Te entregamos el sitio con un panel simple y una capacitación grabada para que puedas cambiar textos, imágenes, productos o propiedades sin depender de nosotros.",
  },
  {
    id: "faq-mantenimiento",
    question: "¿Incluye mantenimiento?",
    answer:
      "Ofrecemos planes mensuales de mantenimiento con actualizaciones, copias de seguridad, monitoreo de seguridad y velocidad, y horas para cambios. Los primeros 30 días después de publicar están incluidos en todos los proyectos.",
  },
  {
    id: "faq-sitios-existentes",
    question: "¿Trabajan con sitios que ya existen?",
    answer:
      "Sí. Muchas veces no hace falta rehacer todo: auditamos tu WordPress actual y priorizamos las mejoras de SEO técnico, velocidad y contenido que más impacto tienen.",
  },
];

/* --------------------------------- Contacto ------------------------------- */

export const contactSection = {
  id: "contacto",
  eyebrow: "Contacto",
  title: [{ text: "Contanos sobre tu" }, { text: "proyecto", accent: true }] satisfies RichTitle,
  description:
    "Completá el formulario y en menos de 24 horas hábiles te contactamos para coordinar una auditoría gratis de tu sitio.",
  fields: {
    nombre: { label: "Nombre y apellido", placeholder: "¿Cómo te llamás?" },
    whatsapp: { label: "WhatsApp", placeholder: "+54 9 11 5555 0000" },
    email: { label: "Email", placeholder: "vos@tuempresa.com" },
    sitio: { label: "URL de tu sitio actual (opcional)", placeholder: "tusitio.com" },
    mensaje: { label: "Mensaje", placeholder: "Contanos qué necesitás y qué objetivos tenés" },
  },
  submit: "Enviar consulta",
  submitting: "Enviando…",
  success: {
    title: "¡Gracias! Recibimos tu consulta.",
    text: "Te vamos a escribir en menos de 24 horas hábiles. Mientras tanto, revisá tu email.",
    again: "Enviar otra consulta",
  },
  error: "No pudimos enviar tu consulta. Probá de nuevo o escribinos directo por email.",
  privacy: {
    before: "Al enviar aceptás nuestra",
    link: "política de privacidad",
    after: ". No compartimos tus datos con nadie.",
  },
};

/* ---------------------------------- Footer -------------------------------- */

export const footer = {
  tagline: site.slogan,
  ctaTitle: "¿Hablamos de tu próximo sitio?",
  columns: [
    {
      title: "Servicios",
      links: services.map((s) => ({ label: s.title, href: "/#servicios" as const })),
    },
    {
      title: "Estudio",
      links: [...nav, { label: "Preguntas frecuentes", href: "/#faq" as const }],
    },
  ],
  legal: [
    { label: "Política de privacidad", href: "/privacidad" },
    { label: "Cookies", href: "/cookies" },
  ],
} as const;
