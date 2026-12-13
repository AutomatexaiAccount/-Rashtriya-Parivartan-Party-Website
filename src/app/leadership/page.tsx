import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { LeadershipClient } from "@/components/LeadershipClient";
import { getAllStates, getSocialLinks, getVerifiedLeaders } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Party Leadership & National President | Rashtriya Parivartan Party",
  description:
    "Explore the leadership of Rashtriya Parivartan Party (Akhand Bharat), including Founder and National President Shri Anendra Kumar Singh ‘Krantikari’, national leadership and organisational framework.",
  keywords: [
    "Rashtriya Parivartan Party Leadership",
    "Anendra Kumar Singh Krantikari",
    "National President Rashtriya Parivartan Party",
    "Party Founder",
    "National Leadership",
    "State Leadership Directory",
    "Political Party Leadership India",
  ],
};

export default async function LeadershipPage() {
  const socialLinks = await getSocialLinks();
  const leaders = await getVerifiedLeaders();
  const states = await getAllStates();

  return (
    <SiteShell socialLinks={socialLinks}>
      <LeadershipClient leaders={leaders} states={states} />
    </SiteShell>
  );
}
