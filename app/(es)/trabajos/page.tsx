import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Works } from "@/components/Works";
import { site } from "@/content/config";
import { es } from "@/content/es";

const title = "Trabajos: tiendas, páginas y sistemas";
const description = "Tiendas online, páginas web, landing pages y sistemas de turnos que hicimos. Están publicados: entrá y probalos.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/trabajos" },
  openGraph: { type: "website", locale: "es_AR", siteName: site.name, url: "/trabajos", title, description },
};

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="pb-20 pt-10 md:pb-28 md:pt-16">
        <div className="wrap">
          <h1 className="max-w-[18ch] text-hero">Seis trabajos para abrir y probar</h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-malva md:text-xl">Una tienda, dos sistemas de turnos, un complejo de cabañas, una hamburguesería y una demo municipal. Cada uno resuelve algo distinto.</p>
          <div className="mt-14"><Works t={es} heading="h2" /></div>
        </div>
      </section>
      <Contact t={es.contact} />
    </main>
  );
}
