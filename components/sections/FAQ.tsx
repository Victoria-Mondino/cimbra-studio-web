import type { Dictionary } from "@/content/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

/**
 * PREGUNTAS FRECUENTES (Server Component)
 * Las mismas preguntas alimentan el schema FAQPage (ver JsonLd.tsx).
 */
export function FAQ({ t }: { t: Dictionary }) {
  const { faqSection, faqs } = t;
  const titleId = `${faqSection.id}-titulo`;

  return (
    <section id={faqSection.id} aria-labelledby={titleId} className="section-y relative z-10 bg-blanco-roto text-negro">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28">
            <SectionTitle id={titleId} eyebrow={faqSection.eyebrow} title={faqSection.title} tone="light" />
            <p className="max-w-sm text-base leading-relaxed text-malva-oscuro">{faqSection.aside.text}</p>
            <Button href={faqSection.aside.cta.href} className="self-start">
              {faqSection.aside.cta.label}
            </Button>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion items={faqs} defaultOpen={0} headingLevel={3} tone="light" />
        </div>
      </div>
    </section>
  );
}
