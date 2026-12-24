import { getDictionary } from "@/content";
import { legalDocs } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/layout/LegalPage";

const t = getDictionary("en");
const doc = legalDocs.en.privacy;

export const metadata = buildPageMetadata(t, "privacy", doc.title, doc.description);

export default function Page() {
  return <LegalPage doc={doc} updatedLabel={t.ui.updated} />;
}
