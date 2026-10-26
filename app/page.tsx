import nextDynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { Servicios } from "@/components/sections/Servicios";
import { Casos } from "@/components/sections/Casos";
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

/** Página generada estáticamente en el build (SSG) */
export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Servicios />
        <Casos />
        <Portfolio />
        <Testimonios />
        <Equipo />
        <Proceso />
        <FAQ />
        <Contacto />
      </main>
    </>
  );
}
