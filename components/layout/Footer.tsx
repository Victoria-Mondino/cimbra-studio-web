import { site } from "@/content/config";
import { services } from "@/content/services";
import type { Dictionary } from "@/content/types";
import { Logo } from "./Logo";

export function Footer({ t }: { t: Dictionary }) {
  const pick = (slugs: string[]) => services.filter((s) => slugs.includes(s.slug)).map((s) => ({ label: s.name, href: `/${s.slug}` }));
  const columns = t.locale === "es"
    ? [
        { title: "Diseño y desarrollo", links: [...pick(["tiendas-online", "tiendas-woocommerce", "landing-pages", "paginas-web", "paginas-wordpress", "sistemas-de-turnos", "aplicaciones-web"]), { label: "Trabajos", href: "/trabajos" }, { label: "Guías", href: "/guias" }] },
        { title: "Google y mejoras", links: pick(["posicionamiento-google-ia", "seo-tiendas-online", "seo-local", "aparecer-en-chatgpt", "rediseno-web", "velocidad-web", "migracion-web", "mantenimiento-web"]) },
      ]
    : [{ title: t.footer.services, links: t.nav }];
  return (
    <footer className="pb-28 pt-16">
      <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-[4fr_3fr_3fr_3fr]">
        <div className="flex flex-col items-start gap-5">
          <a href={t.home} aria-label={site.name}><Logo /></a>
          <p className="max-w-[36ch] text-malva">{t.footer.text}</p>
          <p className="text-malva">{site.city}, {site.region}, Argentina</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="mb-3 font-semibold">{c.title}</h2>
            <ul>{c.links.map((l) => <li key={l.href}><a href={l.href} className="block py-1.5 text-malva hover:text-magenta">{l.label}</a></li>)}</ul>
          </nav>
        ))}
        <div>
          <h2 className="mb-3 font-semibold">{t.footer.contact}</h2>
          <ul className="text-malva">
            <li><a href={site.phoneHref} className="block py-1.5 hover:text-magenta">{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="block py-1.5 [overflow-wrap:anywhere] hover:text-magenta">{site.email}</a></li>
            {site.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="block py-1.5 hover:text-magenta">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap mt-14 flex flex-wrap gap-x-6 gap-y-2 text-sm text-malva">
        <span>© {new Date().getFullYear()} {site.name}</span>
        {t.footer.legal.map((l) => <a key={l.href} href={l.href} className="py-1 hover:text-magenta">{l.label}</a>)}
      </div>
    </footer>
  );
}
