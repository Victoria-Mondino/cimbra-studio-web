import { media, site } from "@/content/config";
import type { Dictionary } from "@/content/types";

/**
 * Datos estructurados (schema.org) en JSON-LD con @graph, en el idioma de la página:
 * Organization + ProfessionalService + WebSite + WebPage + Service (uno por servicio)
 * + FAQPage (generado desde /content/es.ts o /content/en.ts) + BreadcrumbList.
 * La organización usa el mismo @id en los dos idiomas: Google entiende que es la misma.
 */
export function JsonLd({ t }: { t: Dictionary }) {
  const url = site.url;
  const pageUrl = t.homePath === "/" ? url : `${url}${t.homePath}`;
  const orgId = `${url}/#organization`;
  const businessId = `${url}/#business`;
  const servicesUrl = `${pageUrl}#servicios`;

  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      url,
      logo: { "@type": "ImageObject", url: `${url}/icon.svg` },
      email: site.contact.email,
      telephone: site.contact.phone,
      foundingDate: String(site.foundingYear),
      slogan: t.slogan,
      sameAs: site.socials.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.contact.email,
        telephone: site.contact.phone,
        availableLanguage: ["es", "en"],
        areaServed: ["AR", "ES", "419"],
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: site.name,
      description: t.seo.description,
      url: pageUrl,
      image: `${url}${media.hero.poster}`,
      logo: `${url}/icon.svg`,
      email: site.contact.email,
      telephone: site.contact.phone,
      priceRange: "$$",
      parentOrganization: { "@id": orgId },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.contact.city,
        addressRegion: site.contact.region,
        addressCountry: site.contact.country,
      },
      areaServed: t.areaServed.map((name) => ({ "@type": "Place", name })),
      knowsAbout: t.seo.keywords,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.breadcrumb.services,
        itemListElement: t.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${pageUrl}#servicio-${s.id}` },
        })),
      },
    },
    ...t.services.map((s) => ({
      "@type": "Service",
      "@id": `${pageUrl}#servicio-${s.id}`,
      name: s.schemaName,
      serviceType: s.title,
      description: s.description,
      provider: { "@id": businessId },
      areaServed: t.areaServed,
      inLanguage: t.lang,
      url: servicesUrl,
    })),
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: site.name,
      inLanguage: ["es-AR", "en"],
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: t.seo.title,
      description: t.seo.description,
      inLanguage: t.lang,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": businessId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      inLanguage: t.lang,
      mainEntity: t.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.breadcrumb.home, item: pageUrl },
        { "@type": "ListItem", position: 2, name: t.breadcrumb.services, item: servicesUrl },
      ],
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    // Evita que un "<" en el contenido cierre el <script>
    .replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
