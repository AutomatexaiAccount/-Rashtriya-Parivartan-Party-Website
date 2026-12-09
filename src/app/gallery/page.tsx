import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { GalleryClient } from "@/components/GalleryClient";
import { getGalleryItems, getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Gallery — Photos, Posters & Media",
  description:
    "Official Photo, Brochure, and Video Gallery of Rashtriya Parivartan Party (Akhand Bharat).",
};

export default async function GalleryPage() {
  const [socialLinks, items] = await Promise.all([
    getSocialLinks(),
    getGalleryItems(),
  ]);

  return (
    <SiteShell socialLinks={socialLinks}>
      <GalleryClient items={items} />
    </SiteShell>
  );
}

