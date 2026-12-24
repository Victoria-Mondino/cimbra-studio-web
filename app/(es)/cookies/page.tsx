import { getDictionary } from "@/content";
import { legalDocs } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/layout/LegalPage";

const t = getDictionary("es");
const doc = legalDocs.es.cookies;

export const metadata = buildPageMetadata(t, "cookies", doc.title, doc.description);

export default function Page() {
  return <LegalPage doc={doc} updatedLabel={t.ui.updated} />;
}
