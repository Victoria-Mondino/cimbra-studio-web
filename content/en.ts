/**
 * ==========================================================
 *  TEXTOS EN INGLÉS — Cimbra Studio  (versión en /en)
 * ==========================================================
 * Misma forma que /content/es.ts. Si agregás un texto en español,
 * TypeScript te va a pedir su versión en inglés acá.
 */

import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  lang: "en",
  ogLocale: "en_US",
  homePath: "/en",
  languageName: "English",
  numberLocale: "en-US",
  slogan: "We build WordPress sites that Google finds.",
  seo: {
    title: "WordPress Web Development & SEO | Cimbra Studio",
    description:
      "WordPress web development and technical SEO agency. Fast Elementor sites, WooCommerce stores and search rankings that bring in real inquiries.",
    keywords: [
      "WordPress web development",
      "SEO agency",
      "search engine optimization",
      "Elementor web design",
      "WooCommerce store",
      "technical SEO",
      "local SEO",
      "WordPress speed optimization",
    ],
  },
  contactHours: "Monday to Friday, 9 am to 6 pm (ART)",
  areaServed: ["Argentina", "Latin America", "Spain"],

  nav: [
    { label: "Services", href: "/en#servicios" },
    { label: "Portfolio", href: "/en#portfolio" },
    { label: "Process", href: "/en#proceso" },
    { label: "About", href: "/en#equipo" },
    { label: "Contact", href: "/en#contacto" },
  ],
  headerCta: { label: "Get your audit", href: "/en#contacto" },

  ui: {
    skipLink: "Skip to content",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    goHome: "go to homepage",
    newTab: "(opens in a new tab)",
    social: "Social",
    rights: "WordPress web development and SEO.",
    worksWith: "Working with clients in",
    and: "and",
    country: "Argentina",
    languageLabel: "Language",
    projectsAvatars: "Some of our projects",
    step: "Step",
    deliverablesOf: "Deliverables for",
    testimonialsRegion: "Client testimonials",
    honeypot: "Leave this empty",
    newBadge: "New",
    servicesAside: "Request a proposal",
    legalEyebrow: "Legal",
    lastUpdated: "Last updated",
  },

  mediaAlt: {
    servicios: "Sculpture of stacked dark pieces over a green landscape, a symbol of a solid structure",
    proceso: "A person facing a doorway of light in the fog, the path from audit to results",
  },

  hero: {
    eyebrow: "WordPress development and SEO agency",
    title: [
      { text: "WordPress", accent: true },
      { text: "web development and SEO so your business shows up on" },
      { text: "Google", accent: true },
    ],
    description:
      "We design and build fast WordPress sites that are easy to edit and made to rank. We lay the foundation, optimize it and keep it at the top of Google, with results you can measure.",
    primaryCta: { label: "Get your free audit", href: "/en#contacto" },
    secondaryCta: { label: "See portfolio", href: "/en#portfolio" },
    featuredProject: {
      label: "Featured project",
      name: "Ñamy",
      detail: "Online store · See portfolio",
      href: "/en#portfolio",
    },
    socialProof: {
      value: "+40",
      label: "WordPress sites launched",
      avatars: ["Ñ", "AC", "BS", "CA"],
    },
    scrollHint: "Scroll",
  },

  servicesSection: {
    id: "servicios",
    eyebrow: "Services",
    title: [
      { text: "Everything your" },
      { text: "WordPress", accent: true },
      { text: "site needs to" },
      { text: "rank", accent: true },
    ],
    aside: {
      text: "One team designs, builds and ranks your site. No middlemen, and no pretty websites nobody can find.",
      cta: { label: "Tell us about your project", href: "/en#contacto" },
    },
  },

  services: [
    {
      id: "desarrollo-wordpress",
      number: "01",
      title: "Custom WordPress development",
      description: "Elementor web design, clean code and a dashboard you can edit on your own, without depending on anyone.",
      schemaName: "Custom WordPress and Elementor web development",
    },
    {
      id: "sitios-dinamicos-jetengine",
      number: "02",
      title: "Dynamic sites with JetEngine",
      description: "Catalogs, directories and real estate sites with filters, custom fields and content that updates itself.",
      schemaName: "Dynamic WordPress sites with JetEngine",
      isNew: true,
    },
    {
      id: "tiendas-woocommerce",
      number: "03",
      title: "WooCommerce online stores",
      description:
        "A fast WooCommerce store with local payments and shipping, and product pages built to sell from Google.",
      schemaName: "WooCommerce online store development",
    },
    {
      id: "seo-tecnico",
      number: "04",
      title: "Technical SEO and audits",
      description:
        "Crawling, indexing, site architecture and structured data. We find what is holding your rankings back and fix it.",
      schemaName: "Technical SEO and SEO audits",
    },
    {
      id: "seo-local",
      number: "05",
      title: "Local SEO and Google Business Profile",
      description:
        "Show up on the map when people nearby search for you: an optimized profile, reviews and local pages that convert.",
      schemaName: "Local SEO and Google Business Profile optimization",
    },
    {
      id: "velocidad-mantenimiento",
      number: "06",
      title: "Speed, maintenance and migrations",
      description: "WordPress speed optimization, Core Web Vitals, security and migrations without losing rankings.",
      schemaName: "WordPress speed optimization, maintenance, security and migrations",
    },
  ],

  portfolioSection: {
    id: "portfolio",
    eyebrow: "Portfolio",
    title: [{ text: "Projects that are already" }, { text: "live", accent: true }],
    description: "Online stores, websites, booking systems and apps we designed and built. Go ahead and try them.",
    linkLabel: "Visit site",
  },

  portfolio: [
    {
      id: "namy",
      name: "Ñamy",
      category: "Online store",
      description:
        "E-commerce for natural pet food: a catalog filtered by age, cart, promotions and a warm brand identity that invites people to buy.",
      url: "https://namy-ecommerce.vercel.app",
      image: "/img/portfolio/namy.webp",
      imageAlt: "Screenshot of the Ñamy online store with a French bulldog on the homepage",
    },
    {
      id: "cabanas-altas-cumbres",
      name: "Cabañas Altas Cumbres",
      category: "Tourism · Website",
      description:
        "Website for a cabin resort in the Córdoba hills: full-screen photos, a page for each cabin, gallery, location and nearby activities.",
      url: "https://cabanas-altas-cumbres.vercel.app",
      image: "/img/portfolio/cabanas.webp",
      imageAlt: "Screenshot of the Cabañas Altas Cumbres website with snowy mountains in the background",
    },
    {
      id: "hierro",
      name: "Hierro",
      category: "Restaurant · Website",
      description:
        "Website for a burger joint in Rosario: the burger builds itself as you scroll, plus a priced menu, reviews, location and online ordering.",
      url: "https://hierro-web.vercel.app",
      image: "/img/portfolio/hierro.webp",
      imageAlt: "Screenshot of the Hierro website with a toasted burger bun and sauce pouring onto it",
    },
    {
      id: "serena-ciudadana",
      name: "Serena Ciudadana",
      category: "Local government · Citizen app",
      description:
        "App for the residents of a town: live weather and alerts, ID sign-in, appointments, tax payments, service requests, neighborhood services and news.",
      url: "https://serenaciudadana.vercel.app",
      image: "/img/portfolio/serena.webp",
      imageAlt: "Phone screenshot of the Serena Ciudadana app showing the weather and alerts for the town of Villa Serena",
    },
    {
      id: "bella-studio",
      name: "Bella Studio",
      category: "Booking system",
      description:
        "Booking app for a beauty studio: clients pick a service, see its length and price, and book an appointment from their phone.",
      url: "https://turnos-belleza.vercel.app",
      image: "/img/portfolio/belleza.webp",
      imageAlt: "Phone screenshot of the Bella Studio booking system showing lash services",
    },
    {
      id: "clinica-aurora",
      name: "Clínica Dental Aurora",
      category: "Booking system",
      description:
        "Online appointments for a dental clinic: book in under a minute, check an existing appointment, and a private area for the clinic.",
      url: "https://clinica-dental-turnos.vercel.app",
      image: "/img/portfolio/clinica.webp",
      imageAlt: "Phone screenshot of the Clínica Dental Aurora appointment screen",
    },
  ],

  testimonialsSection: {
    id: "testimonios",
    eyebrow: "Testimonials",
    title: [{ text: "What our" }, { text: "clients", accent: true }, { text: "say" }],
    hint: "Keep scrolling to see more",
  },

  // 👉 REEMPLAZAR: testimonios reales con permiso de tus clientes (mismos que en es.ts)
  testimonials: [
    {
      id: "t1",
      quote:
        "We used to get inquiries only through referrals. With the new site and the SEO work, Google is now our main source of clients.",
      name: "Mariana López",
      role: "Sales Director",
      company: "Inmobiliaria Norte",
      location: "Córdoba",
    },
    {
      id: "t2",
      quote:
        "Our WordPress site took forever to load. They made it lightning fast without touching the design we loved.",
      name: "Dr. Javier Ferreyra",
      role: "Founding Partner",
      company: "Odontología Sur",
      location: "Rosario",
    },
    {
      id: "t3",
      quote:
        "The WooCommerce store turned out great and we can run it ourselves. Organic sales grew month after month.",
      name: "Lucía Benítez",
      role: "Owner",
      company: "Vinoteca Andes",
      location: "Mendoza",
    },
    {
      id: "t4",
      quote:
        "We were terrified of migrating and losing everything we had earned on Google. We didn't lose a single ranking, and the site is a whole new thing.",
      name: "Pablo Rivas",
      role: "Managing Partner",
      company: "Estudio Contable Rivas",
      location: "Madrid",
    },
    {
      id: "t5",
      quote:
        "They explain everything clearly, no fluff. Every month we know what was done and what results it brought. We had never had that before.",
      name: "Carolina Méndez",
      role: "Marketing Manager",
      company: "Veterinaria Patitas",
      location: "La Plata",
    },
    {
      id: "t6",
      quote:
        "They built us a JetEngine directory we update in minutes. What used to be a spreadsheet now ranks on its own.",
      name: "Tomás Aguirre",
      role: "Coordinator",
      company: "Red de Oficios del Sur",
      location: "Bahía Blanca",
    },
  ],

  teamSection: {
    id: "equipo",
    eyebrow: "About us",
    title: [{ text: "The team behind the" }, { text: "results", accent: true }],
    description:
      "We are WordPress developers, technical SEO specialists and designers working at the same table. Like the falsework (cimbra, in Spanish) that holds a structure while it is being built, we support every site until it stands on its own at the top of Google.",
    photoAlt: "A person walking past colorful ribbons of light in a gray room",
  },

  stats: [
    { id: "anios", value: 8, prefix: "+", label: "years of WordPress experience" },
    { id: "sitios", value: 40, prefix: "+", label: "WordPress sites delivered" },
    { id: "keywords", value: 320, prefix: "+", label: "keywords in Google's top 3" },
    { id: "pagespeed", value: 94, suffix: "/100", label: "average PageSpeed score" },
  ],

  processSection: {
    id: "proceso",
    eyebrow: "Process",
    title: [{ text: "A" }, { text: "clear", accent: true }, { text: "method, from audit to top 3" }],
    description: "Four stages, concrete deliverables and reports you can actually understand. You always know where we are and why.",
  },

  processSteps: [
    {
      id: "auditoria",
      number: "01",
      title: "Audit",
      duration: "Week 1",
      description:
        "We analyze your current site, your competitors and how your clients search for you. We spot technical issues and quick wins.",
      deliverables: ["Technical SEO report", "Keyword analysis", "Speed diagnosis"],
    },
    {
      id: "estrategia",
      number: "02",
      title: "Strategy",
      duration: "Week 2",
      description:
        "We define the site architecture, the pages that need to exist and measurable goals for traffic and inquiries.",
      deliverables: ["Sitemap", "Content plan", "Goals and KPIs"],
    },
    {
      id: "desarrollo",
      number: "03",
      title: "WordPress development",
      duration: "Weeks 3 to 6",
      description:
        "We design and build in WordPress with Elementor or JetEngine, focusing on speed, accessibility and SEO from the ground up.",
      deliverables: ["UI design", "Staging site", "Training to edit it"],
    },
    {
      id: "seo-medicion",
      number: "04",
      title: "SEO and tracking",
      duration: "Monthly",
      description:
        "We launch, set up Search Console and Analytics, and work on your rankings with clear monthly reports.",
      deliverables: ["Monthly report", "Rank tracking", "Ongoing improvements"],
    },
  ],

  faqSection: {
    id: "faq",
    eyebrow: "FAQ",
    title: [{ text: "What people always" }, { text: "ask us", accent: true }],
    aside: {
      text: "Have another question? Write to us and we'll get back to you the same day.",
      cta: { label: "Let's talk", href: "/en#contacto" },
    },
  },

  faqs: [
    {
      id: "faq-tiempo-seo",
      question: "How long does SEO take to show results?",
      answer:
        "Technical improvements usually show within 4 to 8 weeks. Steady organic traffic growth generally takes 3 to 6 months, depending on your industry's competition and the starting point of your site. From the first month, we show you concrete progress in a report.",
    },
    {
      id: "faq-elementor-lento",
      question: "Does Elementor make my site slow?",
      answer:
        "Not if it's built well. Slow sites usually come from heavy templates, too many plugins or unoptimized images. We use Elementor in a lightweight way, with caching, lazy loading and best practices so it passes Core Web Vitals.",
    },
    {
      id: "faq-migracion",
      question: "Can you migrate my site without losing rankings?",
      answer:
        "Yes. We inventory all your URLs, build the 301 redirect map, take care of titles, content and structured data, and monitor Search Console for the weeks after the migration.",
    },
    {
      id: "faq-editar",
      question: "Can I edit the website myself?",
      answer:
        "Yes. We hand over the site with a simple dashboard and a recorded training session so you can change text, images, products or listings without depending on us.",
    },
    {
      id: "faq-mantenimiento",
      question: "Is maintenance included?",
      answer:
        "We offer monthly maintenance plans with updates, backups, security and speed monitoring, and hours for changes. The first 30 days after launch are included in every project.",
    },
    {
      id: "faq-sitios-existentes",
      question: "Do you work with existing websites?",
      answer:
        "Yes. Often there's no need to rebuild everything: we audit your current WordPress site and prioritize the technical SEO, speed and content improvements with the biggest impact.",
    },
  ],

  contactSection: {
    id: "contacto",
    eyebrow: "Contact",
    title: [{ text: "Tell us about your" }, { text: "project", accent: true }],
    description:
      "Fill out the form and we'll get in touch within one business day to schedule a free audit of your site.",
    fields: {
      nombre: { label: "Full name", placeholder: "What's your name?" },
      whatsapp: { label: "WhatsApp", placeholder: "+1 555 123 4567" },
      email: { label: "Email", placeholder: "you@yourcompany.com" },
      sitio: { label: "Your current website (optional)", placeholder: "yoursite.com" },
      mensaje: { label: "Message", placeholder: "Tell us what you need and what your goals are" },
    },
    submit: "Send inquiry",
    submitting: "Sending…",
    success: {
      title: "Thank you! We got your message.",
      text: "We'll write back within one business day. In the meantime, keep an eye on your inbox.",
      again: "Send another inquiry",
    },
    error: "We couldn't send your inquiry. Please try again or email us directly.",
    privacy: {
      before: "By sending this form you accept our",
      link: "privacy policy",
      after: ". We never share your data.",
      href: "/en/privacy",
    },
    messages: {
      nombreMin: "Please enter your name (at least 2 letters).",
      nombreMax: "That name is too long.",
      whatsapp: "Enter a valid WhatsApp number, for example +1 555 123 4567.",
      email: "Enter a valid email, for example you@yourcompany.com.",
      sitioMax: "That URL is too long.",
      sitio: "Enter a valid URL, for example yoursite.com.",
      mensajeMin: "Tell us a bit more (at least 10 characters).",
      mensajeMax: "Your message can't be longer than 2,000 characters.",
      invalid: "Please check the highlighted fields.",
      sendError: "We couldn't send your inquiry. Please try again in a few minutes.",
      sent: "Inquiry sent.",
    },
  },

  footer: {
    ctaTitle: "Shall we talk about your next website?",
    servicesTitle: "Services",
    studioTitle: "Studio",
    faqLink: { label: "FAQ", href: "/en#faq" },
    legal: [
      { label: "Privacy policy", href: "/en/privacy" },
      { label: "Cookies", href: "/en/cookies" },
    ],
  },

  notFound: {
    title: "Page not found",
    eyebrow: "Error 404",
    heading: [{ text: "This page is still" }, { text: "under construction", accent: true }],
    text: "The link may be broken, or the page may have moved.",
    cta: "Back to homepage",
  },

  breadcrumb: { home: "Home", services: "WordPress web development and SEO" },
};
