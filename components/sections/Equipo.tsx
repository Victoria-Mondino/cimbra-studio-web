import Image from "next/image";
import { media } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Parallax } from "@/components/ui/Parallax";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

/**
 * EQUIPO Y NÚMEROS (Server Component)
 * Foto grupal con parallax y contadores que cuentan al entrar en pantalla.
 */
export function Equipo({ t }: { t: Dictionary }) {
  const { teamSection, stats } = t;
  const titleId = `${teamSection.id}-titulo`;

  return (
    <section
      id={teamSection.id}
      aria-labelledby={titleId}
      className="section-y relative z-10 bg-blanco-roto text-negro"
    >
      <div className="container-x flex flex-col gap-14 md:gap-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            id={titleId}
            eyebrow={teamSection.eyebrow}
            title={teamSection.title}
            tone="light"
            className="lg:col-span-7"
          />
          <p className="max-w-xl text-base leading-relaxed text-malva-oscuro lg:col-span-5 lg:justify-self-end">
            {teamSection.description}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* 👉 Foto del equipo: reemplazar /public/img/equipo-estudio.webp */}
          <Parallax amount={8} className="aspect-[5/4] w-full rounded-[1.5rem] bg-ciruela lg:col-span-6 md:rounded-[2rem]">
            <Image
              src={media.team.src}
              alt={teamSection.photoAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Parallax>

          <Reveal as="ul" className="grid grid-cols-2 gap-x-6 gap-y-12 lg:col-span-5 lg:col-start-8" y={40}>
            {stats.map((stat) => (
              <li key={stat.id} data-reveal className="flex flex-col gap-3 border-t border-negro/15 pt-6">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  locale={t.numberLocale}
                  className="text-metric font-medium text-negro"
                />
                <span className="max-w-[16rem] text-sm leading-snug text-malva-oscuro">{stat.label}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
