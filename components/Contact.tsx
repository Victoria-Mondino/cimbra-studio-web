import { site } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { ContactForm } from "./ui/ContactForm";

export function Contact({ t, preset }: { t: Dictionary["contact"]; preset?: string }) {
  return (
    <section id="contacto" aria-labelledby="contacto-t" className="seccion bg-magenta text-white">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <h2 id="contacto-t" className="text-titulo">{t.title}</h2>
          <p className="max-w-[42ch] text-lg leading-relaxed">{t.text}</p>
          <p className="leading-relaxed">
            {t.or}<br />
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">{site.email}</a>
          </p>
        </div>
        <div className="text-tinta"><ContactForm t={t} preset={preset} /></div>
      </div>
    </section>
  );
}
