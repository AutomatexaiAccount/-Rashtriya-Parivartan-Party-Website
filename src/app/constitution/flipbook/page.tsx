import React from "react";
import { getConstitutionChapters, getSiteSettingsMap } from "@/lib/queries";
import { FlipBookReader } from "@/components/FlipBookReader";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Constitution 3D FlipBook Reader",
  description:
    "Interactive 3D Open-Book FlipBook Reader for Rashtriya Parivartan Party (Akhand Bharat) Constitution.",
};

export default async function ConstitutionFlipBookPage() {
  const [chapters, settings] = await Promise.all([
    getConstitutionChapters(),
    getSiteSettingsMap(),
  ]);
  const pdfUrl = settings.constitution_pdf_url || "/documents/constitution.pdf";

  return <FlipBookReader chapters={chapters} pdfUrl={pdfUrl} />;
}
