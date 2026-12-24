import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";

/** Preguntas con <details> nativo: funciona sin JavaScript y el texto está siempre en el HTML. */
export function Faqs({ title, items }: { title: string; items: ReadonlyArray<Faq> }) {
  return (
    <section id="preguntas" aria-labelledby="preguntas-t" className="seccion">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr]">
        <h2 id="preguntas-t" className="text-titulo">{title}</h2>
        <div className="border-t border-linea">
          {items.map((f) => (
            <details key={f.q} className="border-b border-linea">
              <summary className="flex items-start justify-between gap-6 py-6 text-lg font-semibold hover:text-magenta">
                <h3 className="font-semibold">{f.q}</h3>
                <Plus className="mas mt-0.5 shrink-0 text-magenta transition-transform" size={22} aria-hidden="true" />
              </summary>
              <p className="max-w-[62ch] pb-7 leading-relaxed text-malva">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
