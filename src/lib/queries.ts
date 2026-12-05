import { getDb } from "./db";
import { ensureSeeded } from "./seed";
import type {
  Leader,
  StateOrg,
  NewsItem,
  PartyEvent,
  GalleryItem,
  ConstitutionChapter,
} from "./types";

function toPlain<T>(val: T): T {
  return JSON.parse(JSON.stringify(val)) as T;
}

export function getSocialLinks() {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT key, value FROM site_settings WHERE key IN ('facebook_url','instagram_url','youtube_url','twitter_url')"
    )
    .all() as Array<{ key: string; value: string }>;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function getSiteSettingsMap(): Record<string, string> {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM site_settings")
    .all() as Array<{ key: string; value: string }>;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function getVerifiedLeaders(): Leader[] {
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare(
        "SELECT * FROM leaders WHERE is_published = 1 AND is_verified = 1 ORDER BY sort_order ASC, id ASC"
      )
      .all() as unknown as Leader[]
  );
}

export function getLeaderById(id: number): Leader | null {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM leaders WHERE id = ? AND is_published = 1")
    .get(id) as unknown as Leader | undefined;
  return row ? toPlain(row) : null;
}

export function getAllStates(): StateOrg[] {
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare("SELECT * FROM states ORDER BY CASE WHEN slug = 'uttar-pradesh' THEN 0 ELSE 1 END, name_en ASC")
      .all() as unknown as StateOrg[]
  );
}

export function getStateBySlug(slug: string): StateOrg | null {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM states WHERE slug = ?")
    .get(slug) as unknown as StateOrg | undefined;
  return row ? toPlain(row) : null;
}

export function getConstitutionChapters(): ConstitutionChapter[] {
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare("SELECT * FROM constitution_chapters ORDER BY sort_order ASC, chapter_number ASC")
      .all() as unknown as ConstitutionChapter[]
  );
}

export function getPublishedNews(type?: string): NewsItem[] {
  ensureSeeded();
  const db = getDb();
  if (type) {
    return toPlain(
      db
        .prepare(
          "SELECT * FROM news WHERE is_published = 1 AND type = ? ORDER BY published_date DESC, id DESC"
        )
        .all(type) as unknown as NewsItem[]
    );
  }
  return toPlain(
    db
      .prepare(
        "SELECT * FROM news WHERE is_published = 1 ORDER BY published_date DESC, id DESC"
      )
      .all() as unknown as NewsItem[]
  );
}

export function getNewsBySlug(slug: string): NewsItem | null {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM news WHERE slug = ? AND is_published = 1")
    .get(slug) as unknown as NewsItem | undefined;
  return row ? toPlain(row) : null;
}

export function getPublishedEvents(): PartyEvent[] {
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare(
        "SELECT * FROM events WHERE is_published = 1 ORDER BY is_upcoming DESC, event_date DESC, id DESC"
      )
      .all() as unknown as PartyEvent[]
  );
}

export function getEventBySlug(slug: string): PartyEvent | null {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM events WHERE slug = ? AND is_published = 1")
    .get(slug) as unknown as PartyEvent | undefined;
  return row ? toPlain(row) : null;
}

export function getGalleryItems(mediaType?: "photo" | "video"): GalleryItem[] {
  ensureSeeded();
  const db = getDb();
  if (mediaType) {
    return toPlain(
      db
        .prepare(
          "SELECT * FROM gallery WHERE is_published = 1 AND media_type = ? ORDER BY event_date DESC, id DESC"
        )
        .all(mediaType) as unknown as GalleryItem[]
    );
  }
  return toPlain(
    db
      .prepare("SELECT * FROM gallery WHERE is_published = 1 ORDER BY event_date DESC, id DESC")
      .all() as unknown as GalleryItem[]
  );
}

export function getWingPage(slug: string) {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM pages WHERE slug = ?")
    .get(slug) as
    | {
        slug: string;
        title_en: string;
        title_hi: string;
        content_en: string;
        content_hi: string;
        updated_at: string;
      }
    | undefined;
  return row ? toPlain(row) : undefined;
}

