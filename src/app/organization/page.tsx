import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { OrganizationClient } from "@/components/OrganizationClient";
import { getAllStates, getSocialLinks, getVerifiedLeaders } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Party Organization",
  description:
    "Organizational hierarchy and leadership directory of Rashtriya Parivartan Party (Akhand Bharat) from National to Booth level.",
};

export default function OrganizationPage() {
  const socialLinks = getSocialLinks();
  const leaders = getVerifiedLeaders();
  const states = getAllStates();

  return (
    <SiteShell socialLinks={socialLinks}>
      <OrganizationClient leaders={leaders} states={states} />
    </SiteShell>
  );
}

