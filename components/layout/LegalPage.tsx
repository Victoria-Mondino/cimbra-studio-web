import type { LegalDoc } from "@/content/legal";

/** Plantilla simple y legible para las páginas legales (Server Component) */
type LegalPageProps = { doc: LegalDoc; labels: { eyebrow: string; lastUpdated: string } };

export function LegalPage({ doc, labels }: LegalPageProps) {
  return (
    <main id="main" tabIndex={-1} className="bg-blanco-roto text-negro">
      <article className="container-x max-w-3xl pb-28 pt-40 md:pt-48">
        <header className="flex flex-col gap-4 border-b border-negro/15 pb-10">
          <p className="eyebrow text-malva-oscuro">{labels.eyebrow}</p>
          <h1 className="text-h2 font-medium">{doc.title}</h1>
          <p className="text-sm text-malva-oscuro">{labels.lastUpdated}: {doc.updated}</p>
        </header>
        <div className="flex flex-col gap-10 pt-10">
          {doc.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-h3 font-medium">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="leading-relaxed text-malva-oscuro">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
