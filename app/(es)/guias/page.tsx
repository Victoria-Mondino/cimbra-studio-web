import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { GuideList } from "@/components/GuideList";
import { site } from "@/content/config";
import { es } from "@/content/es";

const title = "Guías para vender y aparecer en Google";
const description = "Guías claras para elegir plataforma, preparar tu página antes de hacer publicidad y aparecer en Google Maps.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/guias" }, openGraph: { type: "website", locale: "es_AR", siteName: site.name, url: "/guias", title, description } };

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="bg-rosa pb-20 pt-12 md:pb-28 md:pt-20">
        <div className="wrap">
          <h1 className="max-w-[18ch] text-hero">Guías para que lo hagas mejor, con o sin nosotros</h1>
          <p className="mb-12 mt-6 max-w-[54ch] text-lg leading-relaxed text-malva md:text-xl">Lo que explicamos una y otra vez por WhatsApp, escrito para que lo uses hoy.</p>
          <GuideList heading="h2" />
        </div>
      </section>
      <Contact t={es.contact} />
    </main>
  );
}
