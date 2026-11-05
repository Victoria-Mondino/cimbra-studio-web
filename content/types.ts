/**
 * Tipos del contenido. Cada idioma (/content/es.ts y /content/en.ts)
 * tiene que completar exactamente esta forma: si falta un texto, TypeScript avisa.
 */

export type Locale = "es" | "en";

export type TitleSegment = { text: string; accent?: boolean };
export type RichTitle = ReadonlyArray<TitleSegment>;

export type Link = { label: string; href: string };

export type Service = {
  /** También define el ícono (ver Servicios.tsx) y el @id del schema */
  id: string;
  number: string;
  title: string;
  description: string;
  /** Nombre del servicio para el schema (más descriptivo que el título) */
  schemaName: string;
  isNew?: boolean;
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

export type Stat = { id: string; value: number; prefix?: string; suffix?: string; label: string };

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverables: ReadonlyArray<string>;
};

export type Faq = { id: string; question: string; answer: string };

/** Mensajes de validación del formulario (los usa Zod en el navegador y en el servidor) */
export type ContactMessages = {
  nombreMin: string;
  nombreMax: string;
  whatsapp: string;
  email: string;
  sitioMax: string;
  sitio: string;
  mensajeMin: string;
  mensajeMax: string;
  invalid: string;
  sendError: string;
  sent: string;
};

export type Dictionary = {
  locale: Locale;
  /** Para <html lang> y hreflang */
  lang: string;
  /** Para Open Graph (es_AR, en_US) */
  ogLocale: string;
  /** Ruta de la home en este idioma ("/" o "/en") */
  homePath: string;
  /** Nombre del idioma en su propio idioma, para el selector */
  languageName: string;
  slogan: string;
  seo: { title: string; description: string; keywords: ReadonlyArray<string> };
  contactHours: string;
  areaServed: ReadonlyArray<string>;
  /** Formato de números (contadores) */
  numberLocale: string;

  nav: ReadonlyArray<Link>;
  headerCta: Link;

  ui: {
    skipLink: string;
    mainNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    goHome: string;
    newTab: string;
    social: string;
    rights: string;
    worksWith: string;
    and: string;
    country: string;
    languageLabel: string;
    projectsAvatars: string;
    step: string;
    deliverablesOf: string;
    testimonialsRegion: string;
    honeypot: string;
    newBadge: string;
    servicesAside: string;
    legalEyebrow: string;
    lastUpdated: string;
  };

  mediaAlt: { servicios: string; proceso: string };

  hero: {
    eyebrow: string;
    title: RichTitle;
    description: string;
    primaryCta: Link;
    secondaryCta: Link;
    featuredProject: { label: string; name: string; detail: string; href: string };
    socialProof: { value: string; label: string; avatars: ReadonlyArray<string> };
    scrollHint: string;
  };

  servicesSection: { id: string; eyebrow: string; title: RichTitle; aside: { text: string; cta: Link } };
  services: ReadonlyArray<Service>;

  portfolioSection: { id: string; eyebrow: string; title: RichTitle; description: string; linkLabel: string };
  portfolio: ReadonlyArray<PortfolioItem>;

  testimonialsSection: { id: string; eyebrow: string; title: RichTitle; hint: string };
  testimonials: ReadonlyArray<Testimonial>;

  teamSection: { id: string; eyebrow: string; title: RichTitle; description: string; photoAlt: string };
  stats: ReadonlyArray<Stat>;

  processSection: { id: string; eyebrow: string; title: RichTitle; description: string };
  processSteps: ReadonlyArray<ProcessStep>;

  faqSection: { id: string; eyebrow: string; title: RichTitle; aside: { text: string; cta: Link } };
  faqs: ReadonlyArray<Faq>;

  contactSection: {
    id: string;
    eyebrow: string;
    title: RichTitle;
    description: string;
    fields: Record<"nombre" | "whatsapp" | "email" | "sitio" | "mensaje", { label: string; placeholder: string }>;
    submit: string;
    submitting: string;
    success: { title: string; text: string; again: string };
    error: string;
    privacy: { before: string; link: string; after: string; href: string };
    messages: ContactMessages;
  };

  footer: {
    ctaTitle: string;
    servicesTitle: string;
    studioTitle: string;
    faqLink: Link;
    legal: ReadonlyArray<Link>;
  };

  notFound: { title: string; eyebrow: string; heading: RichTitle; text: string; cta: string };

  breadcrumb: { home: string; services: string };
};
