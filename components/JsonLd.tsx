import { projects, shot, site } from "@/content/config";
import type { Guide } from "@/content/guides";
import type { ServicePage } from "@/content/services";
import type { Dictionary, Faq } from "@/content/types";

/** Datos estructurados (schema.org). Solo información verificable del negocio. */
const id = `${site.url}/#negocio`;
const areas = ["Argentina", "Latinoamérica"].map((name) => ({ "@type": "Place", name }));

const business = (description: string) => ({
  "@type": "ProfessionalService",
  "@id": id,
  name: site.name,
  description,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}${shot("namy", "escritorio")}`,
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
  areaServed: areas,
  ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
});

const faq = (items: ReadonlyArray<Faq>) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

function Graph({ data }: { data: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function HomeSchema({ t }: { t: Dictionary }) {
  return (
    <Graph data={[
      business(t.seo.description),
      { "@type": "WebSite", "@id": `${site.url}/#sitio`, url: site.url, name: site.name, inLanguage: ["es-AR", "en"], publisher: { "@id": id } },
      { "@type": "ItemList", name: t.hero.workLabel, itemListElement: t.work.items.map((w, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: projects[w.id].name, url: projects[w.id].url, description: w.text, creator: { "@id": id } } })) },
      faq(t.faq.items),
    ]} />
  );
}

export function ServiceSchema({ s }: { s: ServicePage }) {
  const url = `${site.url}/${s.slug}`;
  return (
    <Graph data={[
      { "@type": "Service", "@id": `${url}#servicio`, name: s.name, description: s.seo.description, url, areaServed: areas, provider: { "@type": "ProfessionalService", "@id": id, name: site.name, url: site.url, telephone: site.phone } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Inicio", item: site.url }, { "@type": "ListItem", position: 2, name: s.name, item: url }] },
      faq(s.faqs),
    ]} />
  );
}

export function ArticleSchema({ g }: { g: Guide }) {
  const url = `${site.url}/guias/${g.slug}`;
  const org = { "@type": "Organization", "@id": id, name: site.name, url: site.url };
  return <Graph data={[
    { "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, dateModified: g.date, inLanguage: "es-AR", mainEntityOfPage: url, image: `${site.url}${shot("namy", "escritorio")}`, author: org, publisher: org },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Inicio", item: site.url }, { "@type": "ListItem", position: 2, name: "Guías", item: `${site.url}/guias` }, { "@type": "ListItem", position: 3, name: g.title, item: url }] },
  ]} />;
}
