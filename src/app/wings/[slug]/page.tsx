import React from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { WingDetailClient } from "@/components/WingDetailClient";
import { WING_DETAILS } from "@/data/wingDetails";
import { getSocialLinks, getWingPage } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function WingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const canonicalSlug = slug === "cells-departments" ? "departments" : slug;
  const detail = WING_DETAILS[canonicalSlug];
  const page = await getWingPage(canonicalSlug);

  if (!detail && !page) notFound();

  const socialLinks = await getSocialLinks();

  return (
    <SiteShell socialLinks={socialLinks}>
      <WingDetailClient
        detail={detail || WING_DETAILS["national-council"]}
        cmsTitleEn={page?.title_en}
        cmsTitleHi={page?.title_hi}
        cmsContentEn={page?.content_en}
        cmsContentHi={page?.content_hi}
      />
    </SiteShell>
  );
}
