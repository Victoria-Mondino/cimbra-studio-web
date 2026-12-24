"use client";

import { useState, type FormEvent } from "react";
import { site, whatsappUrl } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { WhatsappIcon } from "./icons";

/**
 * Arma el mensaje y abre WhatsApp. No guarda ni envía datos a ningún servidor.
 * Sin JavaScript, el formulario abre WhatsApp igual con el texto del mensaje.
 */
export function ContactForm({ t, preset }: { t: Dictionary["contact"]; preset?: string }) {
  const [sent, setSent] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `${t.greeting} ${String(d.get("nombre")).trim()}. ${t.needLine} ${d.get("necesito")}.\n${String(d.get("text") ?? "").trim()}`.trim();
    const url = whatsappUrl(text);
    setSent(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form action={`https://wa.me/${site.whatsapp}`} method="get" onSubmit={onSubmit} className="flex flex-col gap-7 rounded-[1.75rem] bg-white p-6 md:p-10">
      <label className="flex flex-col gap-2 font-semibold">
        {t.name}
        <input name="nombre" required autoComplete="name" maxLength={80} className="campo font-normal" />
      </label>
      <fieldset>
        <legend className="mb-3 font-semibold">{t.need}</legend>
        <div className="flex flex-wrap gap-2">
          {t.options.map((o) => (
            <label key={o} className="cursor-pointer">
              <input type="radio" name="necesito" value={o} required defaultChecked={o === preset} className="peer sr-only" />
              <span className="block rounded-full border-[1.5px] border-[#a08f99] px-4 py-2.5 text-[0.95rem] transition-colors hover:border-tinta peer-checked:border-magenta peer-checked:bg-magenta peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-magenta">
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2 font-semibold">
        {t.message}
        <textarea name="text" rows={4} maxLength={1200} placeholder={t.messageHint} className="campo font-normal" />
      </label>
      <div className="flex flex-col gap-3">
        <button type="submit" className="btn btn-lleno w-full sm:w-fit"><WhatsappIcon /> {t.submit}</button>
        <p className="text-sm text-malva">{t.note}</p>
        <p role="status" className="text-sm font-semibold">
          {sent && <>{t.opened} <a href={sent} target="_blank" rel="noopener noreferrer" className="subrayado">{t.retry}</a></>}
        </p>
      </div>
    </form>
  );
}
