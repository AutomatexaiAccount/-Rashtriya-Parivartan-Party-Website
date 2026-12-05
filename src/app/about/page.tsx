import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { AboutClient } from "@/components/AboutClient";
import { getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Party",
  description:
    "About Rashtriya Parivartan Party (Akhand Bharat) — History, Founder Shri Anendra Kumar Singh, Philosophy, Vision, Mission, and Headquarters.",
};

export default async function AboutPage() {
  const socialLinks = await getSocialLinks();
  return (
    <SiteShell socialLinks={socialLinks}>
      <AboutClient />
    </SiteShell>
  );
}

