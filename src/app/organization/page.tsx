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

export default async function OrganizationPage() {
  const socialLinks = await getSocialLinks();
  const leaders = await getVerifiedLeaders();
  const states = await getAllStates();

  return (
    <SiteShell socialLinks={socialLinks}>
      <OrganizationClient leaders={leaders} states={states} />
    </SiteShell>
  );
}

