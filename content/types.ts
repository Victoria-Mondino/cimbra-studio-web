import type { ProjectId } from "./config";

export type Locale = "es" | "en";
export type Link = { label: string; href: string };
export type Faq = { q: string; a: string };

/** Textos de la portada. Cada idioma completa la misma forma: si falta algo, TypeScript avisa. */
export type Dictionary = {
  locale: Locale;
  lang: string;
  ogLocale: string;
  home: string;
  seo: { title: string; description: string };
  ui: {
    skip: string; menu: string; close: string; nav: string; language: string;
    newTab: string; whatsapp: string; legal: string; updated: string; back: string;
  };
  nav: ReadonlyArray<Link>;
  cta: string;
  /** Mensaje que aparece escrito al abrir WhatsApp */
  waText: string;
  hero: { title: string; text: string; secondary: string; workLabel: string };
  services: {
    title: string;
    text: string;
    items: ReadonlyArray<{ title: string; text: string; href: string; more: string; project: ProjectId; bullets: ReadonlyArray<string> }>;
  };
  work: { title: string; text: string; visit: string; items: ReadonlyArray<{ id: ProjectId; kind: string; text: string; features: ReadonlyArray<string> }> };
  /** El arco que se arma con el scroll: siete piezas y un cierre */
  build: { title: string; text: string; steps: ReadonlyArray<{ title: string; text: string }> };
  compare: { title: string; text: string; columns: ReadonlyArray<string>; rows: ReadonlyArray<{ label: string; cells: ReadonlyArray<string> }> };
  trades: { title: string; text: string; items: ReadonlyArray<{ title: string; text: string }> };
  countries: { title: string; text: string; items: ReadonlyArray<{ title: string; text: string }>; note: string };
  search: { title: string; text: string; points: ReadonlyArray<{ title: string; text: string }>; note: string; link?: Link;
    demo: { query: string; resultTitle: string; resultText: string; place: string; question: string; assistant: string; answer: string; source: string; note: string } };
  process: { title: string; steps: ReadonlyArray<{ title: string; text: string }> };
  faq: { title: string; items: ReadonlyArray<Faq> };
  contact: {
    title: string; text: string; name: string; need: string; options: ReadonlyArray<string>;
    message: string; messageHint: string; submit: string; note: string; opened: string; retry: string; or: string;
    greeting: string; needLine: string;
  };
  footer: { text: string; services: string; contact: string; legal: ReadonlyArray<Link> };
};
