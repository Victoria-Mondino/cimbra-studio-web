import { projects, site } from "@/content/config";
import { es } from "@/content/es";
import { guides } from "@/content/guides";
import { services } from "@/content/services";

export const dynamic = "force-static";

/** Resumen del sitio en texto plano, para asistentes de IA. Sale del mismo contenido que las páginas. */
export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${es.seo.description}`,
    `Ubicación: ${site.city}, ${site.region}, Argentina. Trabajo a distancia en Argentina y Latinoamérica.\nWhatsApp: ${site.phone}\nEmail: ${site.email}`,
    `## Servicios\n${services.map((s) => `- [${s.name}](${site.url}/${s.slug}): ${s.intro}`).join("\n")}`,
    `## Guías\n${guides.map((g) => `- [${g.title}](${site.url}/guias/${g.slug}): ${g.description}`).join("\n")}`,
    `## Proyectos\n${es.work.items.map((w) => `- [${projects[w.id].name}](${projects[w.id].url}) (${w.kind}): ${w.text}`).join("\n")}`,
    `## Preguntas frecuentes\n${es.faq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`,
  ].join("\n\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
