import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { StatesClient } from "@/components/StatesClient";
import { getAllStates, getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "State & District Organizations",
  description:
    "Explore Rashtriya Parivartan Party (Akhand Bharat) state organizations across all 28 States and 8 Union Territories of India.",
};

export default async function StatesPage() {
  const socialLinks = await getSocialLinks();
  const states = await getAllStates();

  return (
    <SiteShell socialLinks={socialLinks}>
      <StatesClient states={states} />
    </SiteShell>
  );
}
