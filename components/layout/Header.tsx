"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AppWindow, ArrowRight, ArrowRightLeft, CalendarCheck, ChevronDown, Gauge, LayoutDashboard, MapPin, Megaphone,
  Menu, PackageSearch, PencilLine, RefreshCcw, Search, ShoppingBag, ShoppingCart, Sparkles, Wrench, X, type LucideIcon,
} from "lucide-react";
import { shot, site, whatsappUrl } from "@/content/config";
import { menu, type IconName, type MenuGroup } from "@/content/menu";
import type { Dictionary } from "@/content/types";
import { Logo } from "./Logo";

const icons: Record<IconName, LucideIcon> = {
  tienda: ShoppingCart, landing: Megaphone, web: AppWindow, turnos: CalendarCheck, app: LayoutDashboard, woo: ShoppingBag, wp: PencilLine,
  rediseno: RefreshCcw, google: Search, seo: PackageSearch, mapa: MapPin, ia: Sparkles, velocidad: Gauge, migrar: ArrowRightLeft, mantener: Wrench,
};

function Icon({ name, className }: { name: IconName; className: string }) {
  const I = icons[name];
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center ${className}`}><I size={21} strokeWidth={1.9} /></span>;
}

function Panel({ g }: { g: MenuGroup }) {
  return (
    <div className="p-6 xl:p-8">
      <ul className={`grid gap-4 ${g.highlights.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {g.highlights.map((h) => (
          <li key={h.slug}>
            <a href={`/${h.slug}`} className="group flex h-full items-center gap-4 rounded-2xl bg-rosa p-4 xl:p-5">
              <Icon name={h.icon} className="h-13 w-13 rounded-t-full bg-magenta pt-1 text-white" />
              <span>
                <span className="block text-sm font-semibold text-magenta">{h.tag}</span>
                <span className="mt-0.5 block text-lg font-semibold leading-snug tracking-[-0.015em] group-hover:underline">{h.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-7 grid grid-cols-[1fr_15rem] gap-8 xl:grid-cols-[1fr_17rem]">
        <div className={`grid gap-6 ${g.columns.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
          {g.columns.map((c) => (
            <div key={c.title}>
              <p className="border-b border-linea pb-3 font-semibold">{c.title}</p>
              <ul className="mt-2">
                {c.items.map((i) => (
                  <li key={i.slug}>
                    <a href={`/${i.slug}`} className="group -mx-2 flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-rosa">
                      <Icon name={i.icon} className="h-10 w-10 rounded-lg bg-rosa text-magenta transition-colors group-hover:bg-white" />
                      <span><span className="block font-semibold leading-tight">{i.title}</span><span className="mt-1 block text-[0.95rem] leading-snug text-malva">{i.text}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="flex flex-col gap-4 border-l border-linea pl-8">
          {g.featured.map((f) => (
            <li key={f.id}>
              <a href={`/${f.slug}`} className="group block">
                <span className="relative block aspect-[16/9] overflow-hidden rounded-xl border border-linea"><Image src={shot(f.id, "escritorio")} alt="" fill sizes="240px" className="object-cover object-top" /></span>
                <span className="mt-2 flex items-center gap-1.5 font-semibold group-hover:text-magenta">{f.title} <ArrowRight size={16} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type Props = { locale: string; nav: Dictionary["nav"]; cta: string; waText: string; home: string; ui: Dictionary["ui"] };

/** Encabezado. En español tiene el menú grande; en inglés, los links de la portada. */
export function Header({ locale, nav, cta, waText, home, ui }: Props) {
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();
  const mega = locale === "es";

  useEffect(() => { setActive(null); setMobile(false); }, [pathname]);

  useEffect(() => {
    if (active === null && !mobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (active !== null) root.current?.querySelector<HTMLElement>(`[data-grupo="${active}"]`)?.focus();
      else burger.current?.focus();
      setActive(null);
      setMobile(false);
    };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setActive(null); setMobile(false); } };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [active, mobile]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Con mouse se abre al pasar; con teclado o pantalla táctil, al tocar. Una pausa corta evita aperturas accidentales.
  const hover = (i: number | null, wait: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), wait);
  };

  return (
    <>
      {mega && (
        <div className="hidden bg-tinta text-[0.95rem] text-white lg:block">
          <div className="wrap flex h-10 items-center justify-between">
            <span>{site.city}, {site.region}. Trabajamos con toda Latinoamérica</span>
            <ul className="flex gap-7">
              <li><a href="/#proceso" className="py-2 hover:underline">Cómo trabajamos</a></li>
              <li><a href="/guias" className="py-2 hover:underline">Guías</a></li>
              <li><a href="/#preguntas" className="py-2 hover:underline">Preguntas</a></li>
              <li><a href={site.phoneHref} className="py-2 font-semibold hover:underline">{site.phone}</a></li>
            </ul>
          </div>
        </div>
      )}
      <header ref={root} className="sticky top-0 z-40 border-b border-linea bg-white" onPointerLeave={hover(null, 220)}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setActive(null); }}>
        <div className="wrap flex h-[4.75rem] items-center justify-between gap-4">
          <a href={home} aria-label={site.name}><Logo /></a>
          <nav aria-label={ui.nav} className="hidden lg:block">
            <ul className="flex items-center gap-1 font-medium">
              {mega ? (
                <>
                  {menu.map((g, i) => (
                    <li key={g.label}>
                      <button type="button" data-grupo={i} aria-expanded={active === i} aria-controls={`panel-${i}`}
                        onPointerEnter={hover(i, active === null ? 120 : 60)}
                        onClick={(e) => { clearTimeout(timer.current); setActive(active === i && e.detail === 0 ? null : active === i ? active : i); }}
                        className={`flex h-[4.75rem] cursor-pointer items-center gap-1.5 px-4 ${active === i ? "text-magenta" : "hover:text-magenta"}`}>
                        {g.label} <ChevronDown size={17} aria-hidden="true" className={`transition-transform ${active === i ? "rotate-180" : ""}`} />
                      </button>
                    </li>
                  ))}
                  <li><a href="/trabajos" onPointerEnter={hover(null, 60)} className="flex h-[4.75rem] items-center px-4 hover:text-magenta">Trabajos</a></li>
                </>
              ) : nav.map((l) => <li key={l.href}><a href={l.href} className="flex h-[4.75rem] items-center px-4 hover:text-magenta">{l.label}</a></li>)}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={whatsappUrl(waText)} target="_blank" rel="noopener noreferrer" className="btn btn-lleno !min-h-11 whitespace-nowrap !px-5 !py-2 text-[0.95rem] max-sm:!hidden">{cta}</a>
            <button ref={burger} type="button" onClick={() => setMobile(!mobile)} aria-expanded={mobile} aria-controls="menu" aria-label={mobile ? ui.close : ui.menu} className="grid h-11 w-11 cursor-pointer place-items-center lg:hidden">
              {mobile ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Paneles del menú grande. Los links están siempre en el HTML para que Google los siga. */}
        {mega && menu.map((g, i) => (
          <div key={g.label} id={`panel-${i}`} hidden={active !== i} onPointerEnter={hover(i, 0)} className="absolute inset-x-0 top-full max-lg:!hidden">
            <div className="mx-auto max-h-[calc(100svh-6rem)] max-w-[1240px] overflow-y-auto overscroll-contain rounded-b-[1.75rem] border-t-[3px] border-magenta bg-white shadow-[0_30px_60px_-15px_rgba(30,15,26,0.35)]">
              <Panel g={g} />
            </div>
          </div>
        ))}

        <nav id="menu" hidden={!mobile} aria-label={ui.nav} className="absolute inset-x-0 top-full max-h-[calc(100svh-4.75rem)] overflow-y-auto overscroll-contain border-b border-linea bg-white pb-24 lg:!hidden">
          <div className="wrap py-3">
            {mega ? (
              <>
                {menu.map((g) => (
                  <details key={g.label} name="menu-celular" className="border-b border-linea">
                    <summary className="flex items-center justify-between py-4 text-xl font-semibold tracking-tight">{g.label} <ChevronDown aria-hidden="true" className="giro text-magenta transition-transform" /></summary>
                    <ul className="pb-4">
                      {g.columns.flatMap((c) => c.items).map((i) => (
                        <li key={i.slug}><a href={`/${i.slug}`} className="flex items-center gap-3 py-2.5"><Icon name={i.icon} className="h-10 w-10 rounded-lg bg-rosa text-magenta" /><span><span className="block font-semibold leading-tight">{i.title}</span><span className="block text-[0.95rem] leading-snug text-malva">{i.text}</span></span></a></li>
                      ))}
                    </ul>
                  </details>
                ))}
                <a href="/trabajos" className="block border-b border-linea py-4 text-xl font-semibold tracking-tight">Trabajos</a>
                <a href="/guias" className="block border-b border-linea py-4 text-xl font-semibold tracking-tight">Guías</a>
                <a href="/#preguntas" onClick={() => setMobile(false)} className="block py-4 text-xl font-semibold tracking-tight">Preguntas</a>
              </>
            ) : nav.map((l) => <a key={l.href} href={l.href} onClick={() => setMobile(false)} className="block border-b border-linea py-4 text-xl font-semibold tracking-tight">{l.label}</a>)}
          </div>
        </nav>
      </header>
    </>
  );
}
