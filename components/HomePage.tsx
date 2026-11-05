import nextDynamic from "next/dynamic";
import { getDictionary, type Locale } from "@/content";
import { Hero } from "@/components/sections/Hero";
import { Servicios } from "@/components/sections/Servicios";
import { Portfolio } from "@/components/sections/Portfolio";
import { Testimonios } from "@/components/sections/Testimonios";
import { Equipo } from "@/components/sections/Equipo";
import { Proceso } from "@/components/sections/Proceso";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/JsonLd";

/**
 * El formulario (React Hook Form + Zod) es lo más pesado de la página y está al final:
 * lo cargamos con import dinámico. Igual se renderiza en el HTML estático (SSR),
 * así que el contenido existe aunque falle el JS.
 */
const Contacto = nextDynamic(() => import("@/components/sections/Contacto").then((m) => m.Contacto));

/**
 * Home completa en un idioma. La usan /app/(es)/page.tsx ("/") y /app/(en)/en/page.tsx ("/en").
 * A los componentes cliente les pasamos solo los textos que usan (menos peso en el HTML).
 */
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <JsonLd t={t} />
      <main id="main" tabIndex={-1}>
        <Hero hero={t.hero} avatarsLabel={t.ui.projectsAvatars} />
        <Servicios t={t} />
        <Portfolio t={t} />
        <Testimonios
          testimonialsSection={t.testimonialsSection}
          testimonials={t.testimonials}
          regionLabel={t.ui.testimonialsRegion}
        />
        <Equipo t={t} />
        <Proceso
          processSection={t.processSection}
          processSteps={t.processSteps}
          imageAlt={t.mediaAlt.proceso}
          labels={{ step: t.ui.step, deliverablesOf: t.ui.deliverablesOf }}
        />
        <FAQ t={t} />
        <Contacto
          contactSection={t.contactSection}
          hours={t.contactHours}
          honeypotLabel={t.ui.honeypot}
          locale={locale}
        />
      </main>
    </>
  );
}
