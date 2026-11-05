import { getDictionary } from "@/content";
import { legalDocs } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/layout/LegalPage";

const t = getDictionary("es");
const doc = legalDocs.es.privacy;

export const metadata = buildPageMetadata(t, "privacy", doc.title, doc.description);

export default function Page() {
  return <LegalPage doc={doc} labels={{ eyebrow: t.ui.legalEyebrow, lastUpdated: t.ui.lastUpdated }} />;
}
