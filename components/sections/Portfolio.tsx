import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

/**
 * PORTFOLIO (Server Component)
 * Proyectos reales publicados: mockup, categoría, descripción breve y link al sitio.
 * 👉 Para sumar un proyecto, agregalo en `portfolio` dentro de /content/es.ts y /content/en.ts.
 */
export function Portfolio({ t }: { t: Dictionary }) {
  const { portfolioSection, portfolio, ui } = t;
  const titleId = `${portfolioSection.id}-titulo`;

  return (
    <section
      id={portfolioSection.id}
      aria-labelledby={titleId}
      className="section-y relative z-10 bg-blanco-roto text-negro"
    >
      <div className="container-x flex flex-col gap-14 md:gap-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            id={titleId}
            eyebrow={portfolioSection.eyebrow}
            title={portfolioSection.title}
            tone="light"
            className="lg:col-span-7"
          />
          <p className="max-w-md text-base leading-relaxed text-malva-oscuro lg:col-span-5 lg:justify-self-end">
            {portfolioSection.description}
          </p>
        </div>

        <Reveal as="ul" className="grid gap-5 md:grid-cols-2 md:gap-6" y={60} stagger={0.12}>
          {portfolio.map((item) => (
            <li key={item.id} data-reveal>
              <Card as="article" tone="light" className="h-full p-3">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-[1] flex h-full flex-col gap-6 rounded-[12px]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ciruela">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 45vw, 92vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-negro/70 px-3 py-1 text-xs font-medium text-blanco-roto backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-3 pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-h3 font-medium text-negro">{item.name}</h3>
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-negro/15 text-negro transition-colors duration-300 group-hover:border-magenta group-hover:bg-magenta group-hover:text-blanco-roto"
                      >
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                    <p className="max-w-lg text-[0.95rem] leading-relaxed text-malva-oscuro">{item.description}</p>
                    <p className="mt-auto pt-2 text-sm font-medium text-magenta">
                      {portfolioSection.linkLabel}: {item.url.replace(/^https?:\/\//, "")}
                      <span className="sr-only"> {ui.newTab}</span>
                    </p>
                  </div>
                </a>
              </Card>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
