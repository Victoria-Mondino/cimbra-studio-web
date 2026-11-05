import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { Logo } from "./Logo";

/**
 * FOOTER (Server Component)
 * Logo, columnas de servicios y enlaces, teléfono y email en grande, redes y legales.
 */
export function Footer({ t }: { t: Dictionary }) {
  const year = new Date().getFullYear();
  const { footer, ui } = t;
  const servicesHref = t.nav[0]?.href ?? t.homePath;
  const columns = [
    { title: footer.servicesTitle, links: t.services.map((s) => ({ label: s.title, href: servicesHref })) },
    { title: footer.studioTitle, links: [...t.nav, footer.faqLink] },
  ];
  // "Argentina, Latinoamérica y España" / "Argentina, Latin America and Spain"
  const areas = t.areaServed.join(", ").replace(/, ([^,]*)$/, ` ${ui.and} $1`);

  return (
    <footer className="grain relative z-10 overflow-clip bg-negro pt-24 text-blanco-roto md:pt-32">
      <div className="container-x relative z-[2] flex flex-col gap-20">
        {/* Contacto en grande */}
        <div className="flex flex-col gap-8">
          <p className="eyebrow text-malva">{footer.ctaTitle}</p>
          <div className="flex flex-col gap-2">
            <a
              href={`mailto:${site.contact.email}`}
              className="w-fit text-[clamp(1.6rem,0.6rem+4.4vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere] transition-colors duration-300 hover:text-magenta-claro"
            >
              {site.contact.email}
            </a>
            <a
              href={site.contact.phoneHref}
              className="w-fit text-[clamp(1.6rem,1rem+3vw,4rem)] font-light leading-[1.05] tracking-[-0.03em] text-malva transition-colors duration-300 hover:text-blanco-roto"
            >
              {site.contact.phone}
            </a>
          </div>
        </div>

        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-12">
          <div className="flex flex-col gap-5 md:col-span-4">
            <a href={t.homePath} aria-label={`${site.name}, ${ui.goHome}`} className="w-fit">
              <Logo />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-malva">{t.slogan}</p>
            <p className="text-sm text-malva">
              {site.contact.city}, {site.contact.region}, {ui.country} · {ui.worksWith} {areas}
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-3">
              <p className="mb-5 text-sm font-medium text-blanco-roto">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-malva transition-colors duration-300 hover:text-blanco-roto">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-2">
            <p className="mb-5 text-sm font-medium text-blanco-roto">{ui.social}</p>
            <ul className="flex flex-col gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-malva transition-colors duration-300 hover:text-blanco-roto"
                  >
                    {s.label}
                    <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only">{ui.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-malva md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. {ui.rights}
          </p>
          <ul className="flex gap-6">
            {footer.legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors duration-300 hover:text-blanco-roto">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Marca gigante decorativa */}
      <p
        aria-hidden="true"
        className="pointer-events-none relative z-[1] -mb-[0.2em] select-none whitespace-nowrap text-center text-[22vw] font-semibold leading-none tracking-[-0.06em] text-white/[0.04]"
      >
        Cimbra
      </p>
    </footer>
  );
}
