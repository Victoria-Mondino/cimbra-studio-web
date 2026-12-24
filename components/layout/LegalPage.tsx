import type { LegalDoc } from "@/content/legal";

export function LegalPage({ doc, updatedLabel }: { doc: LegalDoc; updatedLabel: string }) {
  return (
    <main id="main" tabIndex={-1} className="seccion">
      <article className="wrap !max-w-3xl">
        <h1 className="text-titulo">{doc.title}</h1>
        <p className="mt-3 text-sm text-malva">{updatedLabel}: {doc.updated}</p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="mt-10 flex flex-col gap-3">
            <h2 className="text-sub">{s.heading}</h2>
            {s.body.map((p) => <p key={p} className="leading-relaxed text-malva">{p}</p>)}
          </section>
        ))}
      </article>
    </main>
  );
}
