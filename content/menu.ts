/** Menú principal: cada opción lleva a su propia página. */
import type { ProjectId } from "./config";

export type IconName = "tienda" | "landing" | "web" | "turnos" | "app" | "woo" | "wp" | "rediseno" | "google" | "seo" | "mapa" | "ia" | "velocidad" | "migrar" | "mantener";
export type MenuItem = { slug: string; title: string; text: string; icon: IconName };
export type MenuGroup = {
  label: string;
  highlights: ReadonlyArray<{ slug: string; tag: string; text: string; icon: IconName }>;
  columns: ReadonlyArray<{ title: string; items: ReadonlyArray<MenuItem> }>;
  featured: ReadonlyArray<{ id: ProjectId; title: string; slug: string }>;
};

export const menu: ReadonlyArray<MenuGroup> = [
  {
    label: "Diseño y desarrollo",
    highlights: [
      { slug: "tiendas-online", tag: "Tiendas online", text: "Vendé sin estar pendiente del chat.", icon: "tienda" },
      { slug: "landing-pages", tag: "Landing pages", text: "Una página hecha para tu campaña.", icon: "landing" },
      { slug: "sistemas-de-turnos", tag: "Turnos", text: "Tus clientes reservan solos.", icon: "turnos" },
    ],
    columns: [
      { title: "Para vender", items: [
        { slug: "tiendas-online", title: "Tiendas online", text: "Catálogo, carrito, pagos y envíos.", icon: "tienda" },
        { slug: "tiendas-woocommerce", title: "Tiendas WooCommerce", text: "Tu tienda sobre WordPress, con panel propio.", icon: "woo" },
        { slug: "landing-pages", title: "Landing pages", text: "Un objetivo por página: comprar o escribir.", icon: "landing" },
      ] },
      { title: "Para mostrarte", items: [
        { slug: "paginas-web", title: "Páginas web", text: "Para empresas, pymes y profesionales.", icon: "web" },
        { slug: "paginas-wordpress", title: "Páginas en WordPress", text: "Con Elementor, fáciles de editar.", icon: "wp" },
        { slug: "rediseno-web", title: "Rediseño web", text: "Actualizá tu sitio sin perder visitas.", icon: "rediseno" },
      ] },
      { title: "Para organizarte", items: [
        { slug: "sistemas-de-turnos", title: "Sistemas de turnos", text: "Reservas online a cualquier hora.", icon: "turnos" },
        { slug: "aplicaciones-web", title: "Sistemas y aplicaciones", text: "Paneles, portales y pedidos a medida.", icon: "app" },
      ] },
    ],
    featured: [
      { id: "namy", title: "Tiendas online", slug: "tiendas-online" },
      { id: "cabanas", title: "Páginas web", slug: "paginas-web" },
    ],
  },
  {
    label: "Google e IA",
    highlights: [
      { slug: "posicionamiento-google-ia", tag: "SEO", text: "Aparecé cuando buscan lo que vendés.", icon: "google" },
      { slug: "aparecer-en-chatgpt", tag: "IA", text: "Que ChatGPT y Gemini te conozcan.", icon: "ia" },
      { slug: "seo-local", tag: "Mapa", text: "Que te encuentren cerca.", icon: "mapa" },
    ],
    columns: [
      { title: "En Google", items: [
        { slug: "posicionamiento-google-ia", title: "Posicionamiento web", text: "La base para competir en los resultados.", icon: "google" },
        { slug: "seo-tiendas-online", title: "SEO para tiendas online", text: "Categorías y productos que se encuentran.", icon: "seo" },
        { slug: "seo-local", title: "Google Maps y SEO local", text: "Perfil, reseñas y búsquedas de tu zona.", icon: "mapa" },
      ] },
      { title: "En inteligencia artificial", items: [
        { slug: "aparecer-en-chatgpt", title: "ChatGPT y Gemini", text: "Contenido que la IA puede leer y citar.", icon: "ia" },
        { slug: "velocidad-web", title: "Velocidad web", text: "Un sitio que abre rápido en el celular.", icon: "velocidad" },
      ] },
    ],
    featured: [
      { id: "hierro", title: "Google Maps y SEO local", slug: "seo-local" },
      { id: "serena", title: "ChatGPT y Gemini", slug: "aparecer-en-chatgpt" },
    ],
  },
  {
    label: "Ya tengo un sitio",
    highlights: [
      { slug: "rediseno-web", tag: "Rediseño", text: "Tu página al día, sin empezar de cero.", icon: "rediseno" },
      { slug: "mantenimiento-web", tag: "Mantenimiento", text: "Alguien que lo cuide por vos.", icon: "mantener" },
    ],
    columns: [
      { title: "Para mejorarlo", items: [
        { slug: "rediseno-web", title: "Rediseño web", text: "Diseño nuevo, mismas direcciones.", icon: "rediseno" },
        { slug: "velocidad-web", title: "Velocidad web", text: "Encontramos qué lo frena.", icon: "velocidad" },
      ] },
      { title: "Para cuidarlo", items: [
        { slug: "mantenimiento-web", title: "Mantenimiento web", text: "Actualizaciones, copias y cambios.", icon: "mantener" },
        { slug: "migracion-web", title: "Migración de sitios", text: "Cambiá de plataforma o alojamiento.", icon: "migrar" },
      ] },
    ],
    featured: [{ id: "cabanas", title: "Rediseño web", slug: "rediseno-web" }, { id: "serena", title: "Mantenimiento web", slug: "mantenimiento-web" }],
  },
];
