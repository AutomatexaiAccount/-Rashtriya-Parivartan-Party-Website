import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { JoinClient } from "@/components/JoinClient";
import { getAllStates, getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Join the Party — Membership Portal",
  description:
    "Become a Primary, Active, or Lifetime Member of Rashtriya Parivartan Party (Akhand Bharat).",
};

export default function JoinPage() {
  const socialLinks = getSocialLinks();
  const states = getAllStates();

  return (
    <SiteShell socialLinks={socialLinks}>
      <JoinClient states={states} />
    </SiteShell>
  );
}

