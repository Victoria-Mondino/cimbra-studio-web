import { HomePage } from "@/components/HomePage";

/** Home en inglés: "/en" (generada estáticamente en el build) */
export const dynamic = "force-static";

export default function Page() {
  return <HomePage locale="en" />;
}
