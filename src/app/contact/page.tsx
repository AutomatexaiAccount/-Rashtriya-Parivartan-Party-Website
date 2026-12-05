import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { ContactClient } from "@/components/ContactClient";
import { getSiteSettingsMap, getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Rashtriya Parivartan Party (Akhand Bharat) — National Headquarters Lucknow and Central Office Noida.",
};

export default function ContactPage() {
  const socialLinks = getSocialLinks();
  const settings = getSiteSettingsMap();

  return (
    <SiteShell socialLinks={socialLinks}>
      <ContactClient settings={settings} />
    </SiteShell>
  );
}

