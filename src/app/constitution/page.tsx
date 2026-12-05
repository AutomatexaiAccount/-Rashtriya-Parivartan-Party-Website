import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { ConstitutionClient } from "@/components/ConstitutionClient";
import {
  getConstitutionChapters,
  getSiteSettingsMap,
  getSocialLinks,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Party Constitution",
  description:
    "Official Constitution of Rashtriya Parivartan Party (Akhand Bharat) organized by chapters and articles.",
};

export default function ConstitutionPage() {
  const socialLinks = getSocialLinks();
  const chapters = getConstitutionChapters();
  const settings = getSiteSettingsMap();

  return (
    <SiteShell socialLinks={socialLinks}>
      <ConstitutionClient
        chapters={chapters}
        pdfUrl={settings.constitution_pdf_url || ""}
      />
    </SiteShell>
  );
}

