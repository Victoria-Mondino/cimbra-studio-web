import { faqs, services, site } from "@/content/site";

/**
 * Datos estructurados (schema.org) en JSON-LD con @graph:
 * Organization + ProfessionalService + WebSite + WebPage + Service (uno por servicio)
 * + FAQPage (generado desde /content/site.ts) + BreadcrumbList.
 * 👉 Revisá dominio, logo, teléfono y dirección antes de publicar.
 */
export function JsonLd() {
  const url = site.url;
  const orgId = `${url}/#organization`;
  const businessId = `${url}/#business`;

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
      slogan: site.slogan,
      sameAs: site.socials.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.contact.email,
        telephone: site.contact.phone,
        availableLanguage: ["es"],
        areaServed: ["AR", "ES", "419"],
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: site.name,
      description: site.seo.description,
      url,
      image: `${url}/opengraph-image`,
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
      areaServed: [
        { "@type": "Country", name: "Argentina" },
        { "@type": "Place", name: "Latinoamérica" },
        { "@type": "Country", name: "España" },
      ],
      knowsAbout: site.seo.keywords,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de desarrollo web WordPress y SEO",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${url}/#servicio-${s.id}` },
        })),
      },
    },
    ...services.map((s) => ({
      "@type": "Service",
      "@id": `${url}/#servicio-${s.id}`,
      name: s.schemaName,
      serviceType: s.title,
      description: s.description,
      provider: { "@id": businessId },
      areaServed: site.areaServed,
      url: `${url}/#servicios`,
    })),
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: site.name,
      inLanguage: site.lang,
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url,
      name: site.seo.title,
      description: site.seo.description,
      inLanguage: site.lang,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": businessId },
      breadcrumb: { "@id": `${url}/#breadcrumb` },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Desarrollo web WordPress y SEO",
          item: `${url}/#servicios`,
        },
      ],
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    // Evita que un "<" en el contenido cierre el <script>
    .replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
