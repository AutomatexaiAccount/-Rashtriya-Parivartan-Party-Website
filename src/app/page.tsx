import React from "react";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import type { Banner, Leader, NewsItem, PartyEvent, GalleryItem } from "@/lib/types";
import { SiteShell } from "@/components/SiteShell";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  ensureSeeded();
  const db = getDb();

  const banners = JSON.parse(
    JSON.stringify(
      db
        .prepare("SELECT * FROM banners WHERE is_published = 1 ORDER BY sort_order ASC, id ASC")
        .all()
    )
  ) as Banner[];

  const leaders = JSON.parse(
    JSON.stringify(
      db
        .prepare("SELECT * FROM leaders WHERE is_published = 1 AND is_verified = 1 ORDER BY sort_order ASC, id ASC")
        .all()
    )
  ) as Leader[];

  const news = JSON.parse(
    JSON.stringify(
      db
        .prepare("SELECT * FROM news WHERE is_published = 1 ORDER BY published_date DESC, id DESC LIMIT 6")
        .all()
    )
  ) as NewsItem[];

  const events = JSON.parse(
    JSON.stringify(
      db
        .prepare("SELECT * FROM events WHERE is_published = 1 ORDER BY is_upcoming DESC, event_date DESC LIMIT 4")
        .all()
    )
  ) as PartyEvent[];

  const gallery = JSON.parse(
    JSON.stringify(
      db
        .prepare("SELECT * FROM gallery WHERE is_published = 1 ORDER BY id DESC LIMIT 6")
        .all()
    )
  ) as GalleryItem[];

  const statesCount = (
    db.prepare("SELECT COUNT(*) as c FROM states").get() as { c: number }
  ).c;

  const settingsRows = db
    .prepare("SELECT key, value FROM site_settings WHERE key IN ('facebook_url','instagram_url','youtube_url','twitter_url')")
    .all() as Array<{ key: string; value: string }>;
  const socialLinks = Object.fromEntries(settingsRows.map((r) => [r.key, r.value]));

  return (
    <SiteShell socialLinks={socialLinks}>
      <HomeClient
        banners={banners}
        leaders={leaders}
        news={news}
        events={events}
        gallery={gallery}
        statesCount={statesCount}
      />
    </SiteShell>
  );
}
