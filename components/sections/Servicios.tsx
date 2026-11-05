import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Database, Gauge, LayoutTemplate, MapPin, SearchCheck, ShoppingBag } from "lucide-react";
import { media } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";

/**
 * SERVICIOS (Server Component)
 * Sube por encima del hero (efecto cortina): por eso tiene z-index mayor y fondo sólido.
 * Las partes animadas son componentes cliente chicos (Reveal, Card, SectionTitle, Parallax).
 */
/** Ícono de cada servicio según su id (el texto vive en /content) */
const icons: Record<string, LucideIcon> = {
  "desarrollo-wordpress": LayoutTemplate,
  "sitios-dinamicos-jetengine": Database,
  "tiendas-woocommerce": ShoppingBag,
  "seo-tecnico": SearchCheck,
  "seo-local": MapPin,
  "velocidad-mantenimiento": Gauge,
};

export function Servicios({ t }: { t: Dictionary }) {
  const { servicesSection, services, ui } = t;
  const titleId = `${servicesSection.id}-titulo`;

  return (
    <section
      id={servicesSection.id}
      aria-labelledby={titleId}
      className="bg-ciruela-gradient grain section-y relative z-10 -mt-px rounded-t-[2rem] shadow-[0_-40px_80px_rgba(0,0,0,0.6)] md:rounded-t-[3rem]"
    >
      <div className="container-x relative z-[2]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Columna principal: título + grilla de 6 cards */}
          <div className="flex flex-col gap-14 lg:col-span-8 md:gap-20">
            <SectionTitle id={titleId} eyebrow={servicesSection.eyebrow} title={servicesSection.title} />

            <Reveal as="ul" className="grid gap-4 sm:grid-cols-2 md:gap-5" y={60} stagger={0.1}>
              {services.map((service) => {
                const Icon = icons[service.id] ?? LayoutTemplate;
                return (
                  <Card
                    as="li"
                    key={service.id}
                    data-reveal
                    className="group flex min-h-[290px] flex-col justify-between gap-10 p-6 md:p-8"
                  >
                    <div className="relative z-[1] flex items-start justify-between gap-4">
                      {/* Ícono numerado */}
                      <span className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-magenta-claro transition-colors duration-500 group-hover:border-magenta-claro/60 group-hover:bg-magenta group-hover:text-blanco-roto">
                          <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <span className="text-sm tabular-nums text-malva">{service.number}</span>
                      </span>
                      {service.isNew && (
                        <span className="rounded-full bg-magenta px-3 py-1 text-xs font-medium text-blanco-roto">{ui.newBadge}</span>
                      )}
                    </div>
                    <div className="relative z-[1] flex flex-col gap-3">
                      <h3 className="text-h3 font-medium text-blanco-roto">{service.title}</h3>
                      <p className="text-[0.95rem] leading-relaxed text-malva">{service.description}</p>
                    </div>
                  </Card>
                );
              })}
            </Reveal>
          </div>

          {/* CTA lateral con render 3D */}
          <aside aria-label={ui.servicesAside} className="lg:col-span-4">
            <div className="flex flex-col gap-6 lg:sticky lg:top-28">
              <Parallax amount={10} className="aspect-[3/4] w-full rounded-[var(--radius-card)] border border-white/10">
                {/* 👉 Render: reemplazar /public/img/servicios-escultura.webp */}
                <Image
                  src={media.servicios.src}
                  alt={t.mediaAlt.servicios}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
              <p className="text-base leading-relaxed text-malva">{servicesSection.aside.text}</p>
              <Button href={servicesSection.aside.cta.href} className="self-start">
                {servicesSection.aside.cta.label}
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
