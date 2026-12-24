import type { CSSProperties } from "react";
import { MapPin, Search, Sparkles } from "lucide-react";
import type { Dictionary } from "@/content/types";

/** Ejemplo ilustrativo de una búsqueda y una respuesta de IA. No representa resultados reales. */
export function AiDemo({ t }: { t: Dictionary["search"]["demo"] }) {
  const d = (n: number) => ({ "--d": n }) as CSSProperties;
  return (
    <figure className="flex flex-col gap-4 text-tinta">
      <div data-fx="in" className="flex items-center gap-3 rounded-full bg-white px-6 py-4 font-medium"><Search size={20} aria-hidden="true" className="shrink-0 text-magenta" />{t.query}</div>
      <div data-fx="in" style={d(3)} className="rounded-3xl bg-white p-6">
        <p className="text-sm text-malva">tunegocio.com</p>
        <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-magenta">{t.resultTitle}</p>
        <p className="mt-1.5 leading-relaxed text-malva">{t.resultText}</p>
        <p className="mt-3 flex items-center gap-2 text-[0.95rem] font-medium"><MapPin size={17} aria-hidden="true" className="text-magenta" />{t.place}</p>
      </div>
      <div data-fx="in" style={d(7)} className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-magenta px-6 py-4 text-white">{t.question}</div>
      <div data-fx="in" style={d(11)} className="max-w-[92%] rounded-3xl rounded-bl-md bg-white p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-magenta"><Sparkles size={17} aria-hidden="true" />{t.assistant}</p>
        <p className="mt-2 leading-relaxed">{t.answer}</p>
        <p className="mt-4 inline-block rounded-full bg-rosa px-4 py-1.5 text-sm font-medium">{t.source}: tunegocio.com</p>
      </div>
      <figcaption className="text-sm text-white/75">{t.note}</figcaption>
    </figure>
  );
}
