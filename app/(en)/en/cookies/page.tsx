import { getDictionary } from "@/content";
import { legalDocs } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/layout/LegalPage";

const t = getDictionary("en");
const doc = legalDocs.en.cookies;

export const metadata = buildPageMetadata(t, "cookies", doc.title, doc.description);

export default function Page() {
  return <LegalPage doc={doc} labels={{ eyebrow: t.ui.legalEyebrow, lastUpdated: t.ui.lastUpdated }} />;
}
