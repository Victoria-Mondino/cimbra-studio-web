/**
 * ==========================================================
 *  TEXTOS EN ESPAÑOL — Cimbra Studio  (versión en /)
 * ==========================================================
 * Editá este archivo para cambiar copys, servicios, portfolio,
 * testimonios o preguntas frecuentes sin tocar los componentes.
 * La versión en inglés está en /content/en.ts y tiene la misma forma.
 *
 * Títulos con acento: arrays de segmentos; los que tienen `accent: true` van en magenta.
 *
 * Slogan — 3 opciones propuestas:
 *  1. "Construimos sitios WordPress que Google encuentra."   ← elegida
 *  2. "Tu WordPress, bien construido y arriba en Google."
 *  3. "Estructura sólida. Posiciones que se sostienen."
 */

import type { Dictionary } from "./types";

export const es: Dictionary = {
  locale: "es",
  lang: "es-AR",
  ogLocale: "es_AR",
  homePath: "/",
  languageName: "Español",
  numberLocale: "es-AR",
  slogan: "Construimos sitios WordPress que Google encuentra.",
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
  contactHours: "Lunes a viernes de 9 a 18 h (ART)",
  areaServed: ["Argentina", "Latinoamérica", "España"],

  nav: [
    { label: "Servicios", href: "/#servicios" },
    { label: "Portfolio", href: "/#portfolio" },
    { label: "Proceso", href: "/#proceso" },
    { label: "Nosotros", href: "/#equipo" },
    { label: "Contacto", href: "/#contacto" },
  ],
  headerCta: { label: "Pedí tu auditoría", href: "/#contacto" },

  ui: {
    skipLink: "Saltar al contenido",
    mainNav: "Navegación principal",
    mobileNav: "Navegación mobile",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    goHome: "ir al inicio",
    newTab: "(se abre en una pestaña nueva)",
    social: "Redes",
    rights: "Desarrollo web WordPress y SEO.",
    worksWith: "Trabajamos con",
    and: "y",
    country: "Argentina",
    languageLabel: "Idioma",
    projectsAvatars: "Algunos de nuestros proyectos",
    step: "Paso",
    deliverablesOf: "Entregables de",
    testimonialsRegion: "Testimonios de clientes",
    honeypot: "No completar",
    newBadge: "Nuevo",
    servicesAside: "Pedí tu propuesta",
    legalEyebrow: "Legales",
    lastUpdated: "Última actualización",
  },

  mediaAlt: {
    servicios: "Escultura de piezas oscuras apiladas sobre un paisaje verde, símbolo de una estructura sólida",
    proceso: "Persona frente a una puerta de luz entre la niebla, el camino de la auditoría al resultado",
  },

  hero: {
    eyebrow: "Agencia de desarrollo web WordPress y SEO",
    // Único H1 de la página, con la keyword principal
    title: [
      { text: "Desarrollo web en" },
      { text: "WordPress", accent: true },
      { text: "y SEO para que tu negocio aparezca en" },
      { text: "Google", accent: true },
    ],
    description:
      "Diseñamos y desarrollamos sitios WordPress rápidos, fáciles de editar y pensados para posicionar. Construimos la estructura, la optimizamos y la sostenemos arriba en Google con resultados que se miden.",
    primaryCta: { label: "Pedí tu auditoría gratis", href: "/#contacto" },
    secondaryCta: { label: "Ver portfolio", href: "/#portfolio" },
    featuredProject: {
      label: "Proyecto destacado",
      name: "Ñamy",
      detail: "Tienda online · Ver portfolio",
      href: "/#portfolio",
    },
    socialProof: {
      value: "+40",
      label: "sitios WordPress publicados",
      // Iniciales de proyectos del portfolio para los avatares
      avatars: ["Ñ", "AC", "BS", "CA"],
    },
    scrollHint: "Deslizá",
  },

  servicesSection: {
    id: "servicios",
    eyebrow: "Servicios",
    title: [
      { text: "Todo lo que tu" },
      { text: "WordPress", accent: true },
      { text: "necesita para" },
      { text: "posicionar", accent: true },
    ],
    aside: {
      text: "Un mismo equipo diseña, desarrolla y posiciona. Sin intermediarios ni sitios lindos que nadie encuentra.",
      cta: { label: "Contanos tu proyecto", href: "/#contacto" },
    },
  },

  services: [
    {
      id: "desarrollo-wordpress",
      number: "01",
      title: "Desarrollo web a medida en WordPress",
      description: "Diseño web con Elementor, código limpio y un panel que vas a poder editar sin depender de nadie.",
      schemaName: "Desarrollo web a medida en WordPress y Elementor",
    },
    {
      id: "sitios-dinamicos-jetengine",
      number: "02",
      title: "Sitios dinámicos con JetEngine",
      description:
        "Catálogos, directorios e inmobiliarias con filtros, campos personalizados y contenido que se actualiza solo.",
      schemaName: "Sitios dinámicos en WordPress con JetEngine",
      isNew: true,
    },
    {
      id: "tiendas-woocommerce",
      number: "03",
      title: "Tiendas online con WooCommerce",
      description:
        "Tu tienda WooCommerce rápida, con pagos y envíos locales, y fichas de producto preparadas para vender desde Google.",
      schemaName: "Desarrollo de tiendas online con WooCommerce",
    },
    {
      id: "seo-tecnico",
      number: "04",
      title: "SEO técnico y auditorías",
      description:
        "Rastreo, indexación, arquitectura y datos estructurados. Detectamos qué frena tu posicionamiento web y lo resolvemos.",
      schemaName: "SEO técnico y auditorías SEO",
    },
    {
      id: "seo-local",
      number: "05",
      title: "SEO local y Google Business Profile",
      description:
        "Aparecé en el mapa cuando te buscan cerca: perfil optimizado, reseñas y páginas locales que convierten.",
      schemaName: "SEO local y optimización de Google Business Profile",
    },
    {
      id: "velocidad-mantenimiento",
      number: "06",
      title: "Velocidad, mantenimiento y migraciones",
      description:
        "Optimización de velocidad WordPress, Core Web Vitals, seguridad y migraciones sin perder posiciones.",
      schemaName: "Optimización de velocidad WordPress, mantenimiento, seguridad y migraciones",
    },
  ],

  portfolioSection: {
    id: "portfolio",
    eyebrow: "Portfolio",
    title: [{ text: "Proyectos que ya están" }, { text: "online", accent: true }],
    description: "Tiendas, sitios, sistemas de turnos y apps que diseñamos y desarrollamos. Entrá y probalos.",
    linkLabel: "Ver sitio",
  },

  // Proyectos reales y publicados. Las imágenes son capturas en /public/img/portfolio.
  portfolio: [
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
      id: "hierro",
      name: "Hierro",
      category: "Gastronomía · Sitio web",
      description:
        "Sitio para una hamburguesería de Rosario: la hamburguesa se arma con el scroll, menú con precios, opiniones, ubicación y pedido online.",
      url: "https://hierro-web.vercel.app",
      image: "/img/portfolio/hierro.webp",
      imageAlt: "Captura del sitio de Hierro con un pan de hamburguesa tostado y salsa cayendo",
    },
    {
      id: "serena-ciudadana",
      name: "Serena Ciudadana",
      category: "Municipalidad · App ciudadana",
      description:
        "App para los vecinos de un municipio: clima y avisos en vivo, ingreso con DNI, turnos, deudas, reclamos, servicios por barrio y noticias.",
      url: "https://serenaciudadana.vercel.app",
      image: "/img/portfolio/serena.webp",
      imageAlt: "Captura en celular de la app Serena Ciudadana con el clima y los avisos de la Municipalidad de Villa Serena",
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
  ],

  testimonialsSection: {
    id: "testimonios",
    eyebrow: "Testimonios",
    title: [{ text: "Lo que dicen nuestros" }, { text: "clientes", accent: true }],
    hint: "Seguí bajando para ver más",
  },

  // 👉 REEMPLAZAR: testimonios reales con permiso de tus clientes
  testimonials: [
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
  ],

  teamSection: {
    id: "equipo",
    eyebrow: "Nosotros",
    title: [{ text: "El equipo detrás de los" }, { text: "resultados", accent: true }],
    description:
      "Somos desarrolladores WordPress, especialistas en SEO técnico y diseñadores que trabajan en la misma mesa. Como la cimbra que sostiene una obra mientras se construye, acompañamos cada sitio hasta que se sostiene solo arriba en Google.",
    photoAlt: "Persona caminando junto a cintas de luz de colores en una sala gris",
  },

  stats: [
    { id: "anios", value: 8, prefix: "+", label: "años de experiencia en WordPress" },
    { id: "sitios", value: 40, prefix: "+", label: "sitios WordPress entregados" },
    { id: "keywords", value: 320, prefix: "+", label: "keywords en el top 3 de Google" },
    { id: "pagespeed", value: 94, suffix: "/100", label: "puntaje promedio en PageSpeed" },
  ],

  processSection: {
    id: "proceso",
    eyebrow: "Proceso",
    title: [{ text: "Un método" }, { text: "claro", accent: true }, { text: "de la auditoría al top 3" }],
    description:
      "Cuatro etapas, entregables concretos y reportes que se entienden. Siempre sabés en qué estamos y por qué.",
  },

  processSteps: [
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
  ],

  faqSection: {
    id: "faq",
    eyebrow: "Preguntas frecuentes",
    title: [{ text: "Lo que siempre nos" }, { text: "preguntan", accent: true }],
    aside: {
      text: "¿Tenés otra duda? Escribinos y te respondemos en el día.",
      cta: { label: "Hablemos", href: "/#contacto" },
    },
  },

  faqs: [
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
  ],

  contactSection: {
    id: "contacto",
    eyebrow: "Contacto",
    title: [{ text: "Contanos sobre tu" }, { text: "proyecto", accent: true }],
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
      href: "/privacidad",
    },
    messages: {
      nombreMin: "Contanos tu nombre (mínimo 2 letras).",
      nombreMax: "El nombre es demasiado largo.",
      whatsapp: "Ingresá un WhatsApp válido, por ejemplo +54 9 11 5555 0000.",
      email: "Ingresá un email válido, por ejemplo vos@tuempresa.com.",
      sitioMax: "La URL es demasiado larga.",
      sitio: "Ingresá una URL válida, por ejemplo tusitio.com.",
      mensajeMin: "Contanos un poco más (mínimo 10 caracteres).",
      mensajeMax: "El mensaje no puede superar los 2000 caracteres.",
      invalid: "Revisá los campos marcados.",
      sendError: "No pudimos enviar tu consulta. Probá de nuevo en unos minutos.",
      sent: "Consulta enviada.",
    },
  },

  footer: {
    ctaTitle: "¿Hablamos de tu próximo sitio?",
    servicesTitle: "Servicios",
    studioTitle: "Estudio",
    faqLink: { label: "Preguntas frecuentes", href: "/#faq" },
    legal: [
      { label: "Política de privacidad", href: "/privacidad" },
      { label: "Cookies", href: "/cookies" },
    ],
  },

  notFound: {
    title: "Página no encontrada",
    eyebrow: "Error 404",
    heading: [{ text: "Esta página no está" }, { text: "en obra", accent: true }],
    text: "Puede que el link esté roto o que la página se haya movido.",
    cta: "Volver al inicio",
  },

  breadcrumb: { home: "Inicio", services: "Desarrollo web WordPress y SEO" },
};
