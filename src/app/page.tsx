import React from "react";
import {
  getAllStates,
  getGalleryItems,
  getPublishedBanners,
  getPublishedEvents,
  getPublishedNews,
  getSocialLinks,
  getVerifiedLeaders,
} from "@/lib/queries";
import { SiteShell } from "@/components/SiteShell";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [banners, leaders, news, events, gallery, states, socialLinks] =
    await Promise.all([
      getPublishedBanners(),
      getVerifiedLeaders(),
      getPublishedNews(),
      getPublishedEvents(),
      getGalleryItems(),
      getAllStates(),
      getSocialLinks(),
    ]);

  return (
    <SiteShell socialLinks={socialLinks}>
      <HomeClient
        banners={banners}
        leaders={leaders}
        news={news.slice(0, 6)}
        events={events.slice(0, 4)}
        gallery={gallery.slice(0, 6)}
        statesCount={states.length}
      />
    </SiteShell>
  );
}
